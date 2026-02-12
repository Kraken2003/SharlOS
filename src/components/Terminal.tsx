import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { SongManifest, songs as manifestSongs } from '@/utils/songManifest';

interface Command {
  input: string;
  output: string[];
}

interface FileSystemItem {
  name: string;
  type: 'file' | 'directory';
  content?: string;
  children?: FileSystemItem[];
  createdAt: string;
  modifiedAt: string;
}

export default function Terminal() {
  const navigate = useNavigate();
  const [history, setHistory] = useState<Command[]>([]);
  const [currentInput, setCurrentInput] = useState('');
  const [songs] = useState<SongManifest[]>(manifestSongs);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [bootSequenceIndex, setBootSequenceIndex] = useState(0);
  const [showBootComplete, setShowBootComplete] = useState(false);
  const [showCliPrompt, setShowCliPrompt] = useState(false);
  const [username, setUsername] = useState('');
  const [awaitingUsername, setAwaitingUsername] = useState(false);
  const [fileSystem, setFileSystem] = useState<FileSystemItem[]>([]);
  const [currentDirectory, setCurrentDirectory] = useState('/home');
  const [currentBootMessages, setCurrentBootMessages] = useState<string[]>([]);
  const [progressValues, setProgressValues] = useState<Record<string, number>>({});
  const [, setCommandsShown] = useState(false);
  
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const bootSoundRef = useRef<HTMLAudioElement>(null);

  // File system utilities (in-memory only)
  const normalizePath = (base: string, target: string): string => {
    const isAbs = target.startsWith('/');
    const raw = isAbs ? target : (base === '/' ? `/${target}` : `${base}/${target}`);
    const parts = raw.split('/');
    const stack: string[] = [];
    for (const p of parts) {
      if (p === '' || p === '.') continue;
      if (p === '..') {
        if (stack.length) stack.pop();
      } else {
        stack.push(p);
      }
    }
    return '/' + stack.join('/');
  };

  const splitParentAndName = (absPath: string): { parent: string; name: string } => {
    const norm = absPath === '' ? '/' : absPath;
    if (norm === '/') return { parent: '/', name: '' };
    const parts = norm.split('/').filter(Boolean);
    const name = parts.pop() || '';
    const parent = '/' + parts.join('/');
    return { parent: parent === '' ? '/' : parent, name };
  };

  const getDirChildren = (absPath: string, fs: FileSystemItem[]): FileSystemItem[] | null => {
    if (absPath === '/' || absPath === '') return fs;
    const parts = absPath.split('/').filter(Boolean);
    let current = fs;
    for (const part of parts) {
      const found = current.find(i => i.type === 'directory' && i.name === part);
      if (!found || !found.children) return null;
      current = found.children;
    }
    return current;
  };

  const getCurrentDirectoryContents = (): FileSystemItem[] => {
    const children = getDirChildren(currentDirectory, fileSystem);
    return children || [];
  };

  const deepCloneFileSystem = (fs: FileSystemItem[]): FileSystemItem[] => {
    return fs.map(item => ({
      ...item,
      children: item.children ? deepCloneFileSystem(item.children) : undefined,
    }));
  };

  const addItemAtPath = (absParentPath: string, item: FileSystemItem, fs: FileSystemItem[]): FileSystemItem[] => {
    const cloned = deepCloneFileSystem(fs);

    if (absParentPath === '/' || absParentPath === '') {
      const exists = cloned.find(i => i.name === item.name);
      if (!exists) cloned.push(item);
      return cloned;
    }

    const parts = absParentPath.split('/').filter(Boolean);
    let current = cloned;

    for (const part of parts) {
      const found = current.find(i => i.type === 'directory' && i.name === part);
      if (!found || !found.children) return fs;
      current = found.children;
    }

    const exists = current.find(i => i.name === item.name);
    if (!exists) current.push(item);
    return cloned;
  };

  const removeItemAtPath = (absParentPath: string, itemName: string, fs: FileSystemItem[]): FileSystemItem[] => {
    const cloned = deepCloneFileSystem(fs);

    if (absParentPath === '/' || absParentPath === '') {
      const idx = cloned.findIndex(i => i.name === itemName);
      if (idx >= 0) cloned.splice(idx, 1);
      return cloned;
    }

    const parts = absParentPath.split('/').filter(Boolean);
    let current = cloned;

    for (const part of parts) {
      const found = current.find(i => i.type === 'directory' && i.name === part);
      if (!found || !found.children) return fs;
      current = found.children;
    }

    const idx = current.findIndex(i => i.name === itemName);
    if (idx >= 0) current.splice(idx, 1);
    return cloned;
  };

  const findItemAtPath = (absPath: string, fs: FileSystemItem[]): FileSystemItem | null => {
    if (absPath === '/' || absPath === '') {
      return {
        name: '/',
        type: 'directory',
        children: fs,
        createdAt: new Date().toISOString(),
        modifiedAt: new Date().toISOString(),
      };
    }
    const { parent, name } = splitParentAndName(absPath);
    const dirChildren = getDirChildren(parent, fs);
    if (!dirChildren) return null;
    return dirChildren.find(i => i.name === name) || null;
  };

  const createDirectory = (name: string): FileSystemItem => {
    return {
      name,
      type: 'directory',
      children: [],
      createdAt: new Date().toISOString(),
      modifiedAt: new Date().toISOString()
    };
  };
  
  const createFile = (name: string, content: string = ''): FileSystemItem => {
    return {
      name,
      type: 'file',
      content,
      createdAt: new Date().toISOString(),
      modifiedAt: new Date().toISOString(),
    };
  };

  // Initialize file system
  useEffect(() => {
    const initialFs: FileSystemItem[] = [
      createDirectory('home'),
      createDirectory('tmp'),
      createDirectory('var'),
    ];
    setFileSystem(initialFs);
  }, []);

    const headerMessage = [
    '',
    '╔══════════════════════════════════════════════════════════════════╗',
    '║                                                                  ║',
    '║                    ORANGECAT TECHNOLOGIES                        ║',
    '║                   ════════════════════════                       ║',
    '║                    SYNTX SYSTEM v2025.3                          ║',
    '║                   ════════════════════════                       ║',
    '║                                                                  ║',
    '║  ███╗░░██╗███████╗░█████╗░  ░██████╗██╗░░░██╗███╗░░██╗████████╗██╗░░██╗  ║',
    '║  ████╗░██║██╔════╝██╔══██╗  ██╔════╝╚██╗░██╔╝████╗░██║╚══██╔══╝╚██╗██╔╝  ║',
    '║  ██╔██╗██║█████╗░░██║░░██║  ╚█████╗░░╚████╔╝░██╔██╗██║░░░██║░░░░╚███╔╝░  ║',
    '║  ██║╚████║██╔══╝░░██║░░██║  ░╚═══██╗░░╚██╔╝░░██║╚████║░░░██║░░░░██╔██╗░  ║',
    '║  ██║░╚███║███████╗╚█████╔╝  ██████╔╝░░░██║░░░██║░╚███║░░░██║░░░██╔╝╚██╗  ║',
    '║  ╚═╝░░╚══╝╚══════╝░╚════╝░  ╚═════╝░░░░╚═╝░░░╚═╝░░╚══╝░░░╚═╝░░░╚═╝░░╚═╝  ║',
    '║                                                                  ║',
    '║               Prithvi Chohan\'s Private Terminal                  ║',
    '║                                                                  ║',
    '╚══════════════════════════════════════════════════════════════════╝',
  ];

  const getProgressBar = (progress: number) => '█'.repeat(progress) + '░'.repeat(10 - progress);

  const staticBootSequence = [
    'Initializing neural interface... [progress]',
    'Establishing secure connection... [progress]',
    'Scanning system for vulnerabilities... [progress]',
    'Loading device drivers... [progress]',
    'Synchronizing system clock... [progress]',
    'Finalizing system configuration... [progress]',
    '',
    '╔══════════════════════════════════════╗',
    '║         BOOT COMPLETE                ║',
    '║     Neural link established          ║',
    '╚══════════════════════════════════════╝',
  ];

  const getAnimatedBootSequence = (messages: string[], _frame: number, progress: Record<string, number>) => {
    return messages.map((message) => {
      const progressKey = message.split('...')[0];
      const currentProgress = progress[progressKey] || 0;

      if (message.includes('[progress]')) {
        return `${progressKey}... [${getProgressBar(currentProgress)}]`;
      }
      return message;
    });
  };

  const commandReference = [
    '',
    '╔══════════════════ AVAILABLE COMMANDS ═══════════════════════════╗',
    '║                                                                 ║',
    '║   help       - Display available commands                       ║',
    '║   about      - Learn about Prithvi                              ║',
    '║   projects   - View current projects                            ║',
    '║   skills     - Display technical skills                         ║',
    '║   contact    - Get contact information                          ║',
    '║   music      - Access music player                              ║',
    '║   clear      - Clear terminal                                   ║',
    '║   exit       - Return to GUI                                    ║',
    '║                                                                 ║',
    '╚═════════════════════════════════════════════════════════════════╝',
    '',
  ];
  
    const commands: Record<string, string[]> = {
    help: [
      'Available commands:',
      '  about, projects, skills, contact, music, clear, exit',
      '  ls, cd, mkdir, touch, cat, rm, pwd, whoami, date'
    ],
    about: [
      'Name: Prithvi Singh Chohan',
      'Role: Co-Founder & Engineer @ SyntX',
      'Status: Building Sovereign AI for India',
      '',
      'Mission: Making coding accessible in 120+ languages.',
    ],
    projects: [
      '[1] SYNTX_AI.dev (Active)',
      '    AI coding assistant, 5600+ users.',
      '',
      '[2] LAGRANGE_OFFLINE.ai (Active)',
      '    On-device AI for Snapdragon X.',
    ],
    skills: [
      'Languages: Python, TypeScript, C++',
      'AI/ML: PyTorch, TensorFlow, LLMs',
      'Cloud: GCP, AWS, Cloudflare',
      'Stack: React, Next.js, Node.js'
    ],
    contact: [
      'Email: prithvi@orangecat.ai',
      'GitHub: github.com/Kraken2003',
      'LinkedIn: linkedin.com/in/prithvichohan'
    ],
    exit: [
      'Returning to GUI...',
    ],
    music: [
       'Type "play" to start music.',
       'Commands: play, pause, next, prev, list'
    ],
    list: songs.map((s, i) => `[${i+1}] ${s.name}`),
    clear: [],
    ls: [], // dynamic
    pwd: [], // dynamic
  };

  // Audio Logic
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || songs.length === 0) return;

    audio.src = songs[currentSongIndex].audioSrc;
    audio.load();

    if (isPlaying) {
      audio.play().catch(console.error);
    }
  }, [currentSongIndex, songs, isPlaying]);


  // Boot Sequence Logic with boot sound
  useEffect(() => {
    if (bootSequenceIndex === 0) {
      setHistory([{ input: '', output: headerMessage }]);
      setCurrentBootMessages([]);

      // Play boot sound once at startup, then advance boot sequence
      const bootAudio = bootSoundRef.current;
      if (bootAudio) {
        bootAudio.currentTime = 0;
        bootAudio
          .play()
          .catch(console.error)
          .finally(() => {
            setBootSequenceIndex(1);
          });
      } else {
        setBootSequenceIndex(1);
      }
    } else if (bootSequenceIndex > 0 && bootSequenceIndex <= staticBootSequence.length) {
      const timer = setTimeout(() => {
        const newMessage = staticBootSequence[bootSequenceIndex - 1];
        setCurrentBootMessages(prev => [...prev, newMessage]);

        if (newMessage.includes('[progress]')) {
          const progressKey = newMessage.split('...')[0];
          let progress = 0;
          const interval = setInterval(() => {
            progress += 1;
            setProgressValues(prev => ({ ...prev, [progressKey]: progress }));
            if (progress >= 10) {
              clearInterval(interval);
              setBootSequenceIndex(prevIndex => prevIndex + 1);
            }
          }, 100);
        } else {
          setBootSequenceIndex(prevIndex => prevIndex + 1);
        }
      }, 500);
      return () => clearTimeout(timer);
    } else if (bootSequenceIndex === staticBootSequence.length + 1 && !showBootComplete) {
      setShowBootComplete(true);
      setAwaitingUsername(true);
    }
  }, [bootSequenceIndex, showBootComplete]);

  useEffect(() => {
    if (currentBootMessages.length > 0) {
      const animated = getAnimatedBootSequence(currentBootMessages, 0, progressValues);
      setHistory([{ input: '', output: [...headerMessage, ...animated] }]);
    }
  }, [currentBootMessages, progressValues]);


  useEffect(() => {
    if ((awaitingUsername || showCliPrompt) && inputRef.current) {
      inputRef.current.focus();
    }
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [history, awaitingUsername, showCliPrompt]);

  const handleCommand = (cmdStr: string) => {
      const parts = cmdStr.trim().split(' ');
      const cmd = parts[0].toLowerCase();
      const args = parts.slice(1);

      if (cmd === 'clear') {
          setHistory([]);
          return;
      }
      
      if (cmd === 'exit') {
          navigate({ to: '/' });
          return;
      }

       if (cmd === 'pwd') {
          setHistory(prev => [...prev, { input: cmdStr, output: [currentDirectory] }]);
          return;
      }
      
      if (cmd === 'ls') {
        const contents = getCurrentDirectoryContents().map(i =>
          `${i.type === 'directory' ? 'd' : '-'} ${i.name}`,
        );
        setHistory(prev => [
          ...prev,
          { input: cmdStr, output: contents.length ? contents : ['(empty)'] },
        ]);
        return;
      }

      if (cmd === 'cd') {
        const target = args[0] ? normalizePath(currentDirectory, args[0]) : '/home';
        const item = findItemAtPath(target, fileSystem);
        if (!item || item.type !== 'directory') {
          setHistory(prev => [
            ...prev,
            { input: cmdStr, output: [`cd: no such directory: ${args[0] || ''}`] },
          ]);
          return;
        }
        setCurrentDirectory(target);
        setHistory(prev => [...prev, { input: cmdStr, output: [] }]);
        return;
      }

      if (cmd === 'mkdir') {
        if (!args[0]) {
          setHistory(prev => [...prev, { input: cmdStr, output: ['mkdir: missing operand'] }]);
          return;
        }
        const target = normalizePath(currentDirectory, args[0]);
        const { parent, name } = splitParentAndName(target);
        if (!name) {
          setHistory(prev => [...prev, { input: cmdStr, output: ['mkdir: invalid name'] }]);
          return;
        }
        const parentDir = findItemAtPath(parent, fileSystem);
        if (!parentDir || parentDir.type !== 'directory') {
          setHistory(prev => [
            ...prev,
            {
              input: cmdStr,
              output: [`mkdir: cannot create directory '${args[0]}': No such file or directory`],
            },
          ]);
          return;
        }
        setFileSystem(fs => addItemAtPath(parent, createDirectory(name), fs));
        setHistory(prev => [...prev, { input: cmdStr, output: [] }]);
        return;
      }

      if (cmd === 'touch') {
        if (!args[0]) {
          setHistory(prev => [...prev, { input: cmdStr, output: ['touch: missing file operand'] }]);
          return;
        }
        const target = normalizePath(currentDirectory, args[0]);
        const { parent, name } = splitParentAndName(target);
        const parentDir = findItemAtPath(parent, fileSystem);
        if (!parentDir || parentDir.type !== 'directory') {
          setHistory(prev => [
            ...prev,
            {
              input: cmdStr,
              output: [`touch: cannot touch '${args[0]}': No such file or directory`],
            },
          ]);
          return;
        }
        setFileSystem(fs => addItemAtPath(parent, createFile(name), fs));
        setHistory(prev => [...prev, { input: cmdStr, output: [] }]);
        return;
      }

      if (cmd === 'rm') {
        if (!args[0]) {
          setHistory(prev => [...prev, { input: cmdStr, output: ['rm: missing operand'] }]);
          return;
        }
        const target = normalizePath(currentDirectory, args[0]);
        const { parent, name } = splitParentAndName(target);
        const item = findItemAtPath(target, fileSystem);
        if (!item) {
          setHistory(prev => [
            ...prev,
            {
              input: cmdStr,
              output: [`rm: cannot remove '${args[0]}': No such file or directory`],
            },
          ]);
          return;
        }
        setFileSystem(fs => removeItemAtPath(parent, name, fs));
        setHistory(prev => [...prev, { input: cmdStr, output: [] }]);
        return;
      }

      if (cmd === 'cat') {
        if (!args[0]) {
          setHistory(prev => [...prev, { input: cmdStr, output: ['cat: missing file operand'] }]);
          return;
        }
        const target = normalizePath(currentDirectory, args[0]);
        const item = findItemAtPath(target, fileSystem);
        if (!item || item.type !== 'file') {
          setHistory(prev => [
            ...prev,
            { input: cmdStr, output: [`cat: ${args[0]}: No such file`] },
          ]);
          return;
        }
        setHistory(prev => [...prev, { input: cmdStr, output: [item.content || ''] }]);
        return;
      }

      if (cmd === 'whoami') {
        setHistory(prev => [
          ...prev,
          { input: cmdStr, output: [username || 'guest'] },
        ]);
        return;
      }

      if (cmd === 'date') {
        setHistory(prev => [
          ...prev,
          { input: cmdStr, output: [new Date().toString()] },
        ]);
        return;
      }

      // Music commands
      if (cmd === 'play') {
          setIsPlaying(true);
          if (audioRef.current) audioRef.current.play();
           setHistory(prev => [...prev, { input: cmdStr, output: [`Playing: ${songs[currentSongIndex].name}`] }]);
          return;
      }
       if (cmd === 'pause') {
          setIsPlaying(false);
          if (audioRef.current) audioRef.current.pause();
           setHistory(prev => [...prev, { input: cmdStr, output: ['Paused'] }]);
          return;
      }
      if (cmd === 'next') {
           setCurrentSongIndex((prev) => (prev + 1) % songs.length);
            setHistory(prev => [...prev, { input: cmdStr, output: ['Skipping to next track...'] }]);
           return;
      }
       if (cmd === 'prev') {
           setCurrentSongIndex((prev) => (prev - 1 + songs.length) % songs.length);
            setHistory(prev => [...prev, { input: cmdStr, output: ['Skipping to previous track...'] }]);
           return;
      }

      if (commands[cmd]) {
          setHistory(prev => [...prev, { input: cmdStr, output: commands[cmd] }]);
      } else {
          setHistory(prev => [...prev, { input: cmdStr, output: [`Command not found: ${cmd}`] }]);
      }
  }


  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      if (awaitingUsername) {
        setUsername(currentInput);
        setAwaitingUsername(false);
        setCommandsShown(true);
        setShowCliPrompt(true);
        setHistory(prev => [...prev, { input: '', output: [`Welcome, ${currentInput}.`, ...commandReference] }]);
        setCurrentInput('');
      } else {
        handleCommand(currentInput);
        setCurrentInput('');
      }
    }
  };

  return (
    <div className="min-h-screen bg-black text-primary font-mono p-4 overflow-hidden flex flex-col" onClick={() => inputRef.current?.focus()}>
      <div className="flex-1 overflow-y-auto custom-scrollbar" ref={terminalRef}>
        {history.map((entry, i) => (
          <div key={i} className="mb-2">
            {entry.input && (
                <div className="flex gap-2 text-primary/80">
                    <span>{username}@{currentDirectory.replace('/', '')}:~$</span>
                    <span>{entry.input}</span>
                </div>
            )}
            {entry.output.map((line, j) => (
              <div key={j} className="whitespace-pre-wrap">{line}</div>
            ))}
          </div>
        ))}
        
        {(awaitingUsername || showCliPrompt) && (
            <div className="flex gap-2 items-center">
                 {awaitingUsername ? (
                     <span>Login as:</span>
                 ) : (
                     <span>{username}@{currentDirectory.replace('/', '')}:~$</span>
                 )}
                <input
                    ref={inputRef}
                    type="text"
                    value={currentInput}
                    onChange={e => setCurrentInput(e.target.value)}
                    onKeyDown={onKeyDown}
                    className="bg-transparent border-none outline-none text-primary flex-1 focus:ring-0"
                    autoFocus
                />
            </div>
        )}
      </div>
      <audio ref={audioRef} className="hidden" />
      <audio ref={bootSoundRef} className="hidden" src="/clisounds/bootsound.mp3" />
    </div>
  );
}
