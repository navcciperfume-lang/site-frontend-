import { createContext, useContext, useState, useCallback, useRef, type ReactNode } from 'react';

export interface Toast {
  id: number;
  message: string;
  image?: string;
  type: 'success' | 'error' | 'info';
  exiting?: boolean;
  showCartAction?: boolean;
}

interface ToastContextValue {
  toasts: Toast[];
  addToast: (message: string, type?: Toast['type'], image?: string, showCartAction?: boolean) => void;
  removeToast: (id: number) => void;
}

const ToastContext = createContext<ToastContextValue>({
  toasts: [],
  addToast: () => {},
  removeToast: () => {},
});

export function useToast() {
  return useContext(ToastContext);
}

let nextId = 0;
const MAX_TOASTS = 3;

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const timersRef = useRef<Map<number, ReturnType<typeof setTimeout>>>(new Map());

  const removeToast = useCallback((id: number) => {
    const timer = timersRef.current.get(id);
    if (timer) {
      clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const startExit = useCallback((id: number) => {
    setToasts(prev => prev.map(t => t.id === id ? { ...t, exiting: true } : t));
    setTimeout(() => removeToast(id), 300);
  }, [removeToast]);

  const addToast = useCallback((message: string, type: Toast['type'] = 'info', image?: string, showCartAction?: boolean) => {
    const id = nextId++;
    setToasts(prev => {
      const updated = prev.length >= MAX_TOASTS ? prev.slice(1) : prev;
      return [...updated, { id, message, type, image, showCartAction }];
    });
    const timer = setTimeout(() => startExit(id), 3200);
    timersRef.current.set(id, timer);
  }, [startExit]);

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
    </ToastContext.Provider>
  );
}
