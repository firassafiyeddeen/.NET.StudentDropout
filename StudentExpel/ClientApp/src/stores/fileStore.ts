// stores/useFileStore.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface FileMetadata {
    name: string
    size: number
    type: string
}

interface FileStore {
    file: File | null
    fileMetadata: FileMetadata | null
    setFile: (file: File) => void
}

export const useFileStore = create<FileStore>()(
    persist(
        (set) => ({
            file: null,
            fileMetadata: null,
            setFile: (file: File) => {
                console.log(`File selected: ${file.name}, Size: ${file.size} bytes, Type: ${file.type}`)
                set({
                    file,
                    fileMetadata: { name: file.name, size: file.size, type: file.type },
                })
            },
        }),
        {
            name: 'file-store', // Name of the storage (localStorage key)
            partialize: (state) => ({ fileMetadata: state.fileMetadata }), // Only persist fileMetadata
        }
    )
)
