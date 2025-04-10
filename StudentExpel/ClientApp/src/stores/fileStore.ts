// stores/useFileStore.ts
import { create } from 'zustand'

interface FileStore {
    file: File | null
    setFile: (file: File) => void
}

export const useFileStore = create<FileStore>((set) => ({
    file: null,
    setFile: (file: File) => {
        console.log(file)
        set({ file })
    }
}))
