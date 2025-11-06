// src/stores/counterStore.ts
import type { ExportConfig } from '@/lib/types'
import { communicationProxyService } from '@/services/communication-proxy.service'
import { create } from 'zustand'
import { immer } from "zustand/middleware/immer"

type ExportConfigStore = {
    config: ExportConfig | null
    loading: boolean
    error: object | null
    fetchExportConfig: () => Promise<void>
    setConfig: (config: ExportConfig) => void
    setColor: (key: string, updatedValue: string | number, isOpacity: boolean) => void
    toggleCustormerPhotoPreference: () => void;
    toggleBrandLogoPreference: () => void;
    setFallbackType: (value: 'placeholder' | 'initials') => void
    setInitialsColor: (key: 'color' | 'backgroundColor', updatedValue: string | number, isOpacity: boolean) => void
    setInitialsBgColor: (updatedValue: string | number, isOpacity: boolean) => void
    setBrandLogo: (url: string) => void
}

// export const useExportConfigStore = create<ExportConfigStore>((set) => ({
//     config: null,
//     setConfig: (config) => set({ config }),
//     setColor: (key, updatedValue, isOpacity) =>
//         set((state) => {
//             if (!state.config) return state
//             return {
//                 config: {
//                     ...state.config,
//                     colors: {
//                         ...state.config.colors,
//                         [key]: {
//                             ...state.config.colors.field[key],
//                             ...(isOpacity
//                                 ? { opacity: Number(updatedValue) }
//                                 : { value: String(updatedValue) }),
//                         },
//                     },
//                 },
//             }
//         }),


// }))

export const useExportConfigStore = create<ExportConfigStore>()(
    immer((set) => ({
        config: null,
        loading: false,
        error: null,
        fetchExportConfig: async () => {
            try {
                set({ loading: true, error: null })
                const exportConfig = await communicationProxyService.get<ExportConfig>({
                    url: 'export/config'
                });

                set({ config: exportConfig as ExportConfig, loading: false })
            } catch (error) {
                set({ error: error as object, loading: false })
            }
        },

        setConfig: (config) => set((state) => {
            state.config = config
        }),

        setColor: (key: string, updatedValue: string | number, isOpacity: boolean) =>
            set((state: ExportConfigStore) => {
                if (!state.config) return
                const target = state.config.colors.field[key]
                if (!target) return
                if (isOpacity) target.opacity = Number(updatedValue)
                else target.value = String(updatedValue)
            }),

        setFallbackType: (value: 'placeholder' | 'initials') =>
            set((state: ExportConfigStore) => {
                if (!state.config) return
                state.config.images.customerPhoto.field.fallback.type = value
            }),

        setInitialsColor: (key: 'color' | 'backgroundColor', updatedValue: string | number, isOpacity: boolean) =>
            set((state: ExportConfigStore) => {
                if (!state.config) return;
                const target = state.config.images.customerPhoto.field.fallback.initialConfig[key];
                if (!target) return
                if (isOpacity) target.opacity = Number(updatedValue)
                else target.value = String(updatedValue)
            }),

        setInitialsBgColor: (updatedValue: string | number, isOpacity: boolean) =>
            set((state: ExportConfigStore) => {
                if (!state.config) return;
                const target = state.config.images.customerPhoto.field.fallback.initialConfig.backgroundColor;
                if (!target) return
                if (isOpacity) target.opacity = Number(updatedValue)
                else target.value = String(updatedValue)
            }),

        toggleCustormerPhotoPreference: () => {
            set((state: ExportConfigStore) => {
                if (!state.config) return;
                const target = state.config?.images.customerPhoto.field;
                if (!target) return;
                target.show = !target.show;
            })
        },

        toggleBrandLogoPreference: () => {
            set((state: ExportConfigStore) => {
                if (!state.config) return;
                const target = state.config?.images.brandLogo;
                if (!target) return;
                target.show = !target.show;
            })
        },

        setBrandLogo: (url: string) => {
            set((state: ExportConfigStore) => {
                if (!state.config) return;
                const target = state.config?.images.brandLogo;
                if (!target) return;
                target.url = url;
            })
        }

    }))
)