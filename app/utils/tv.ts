import {createTV} from 'tailwind-variants/config'

export const tv = createTV({
    twMergeConfig: {
        extend: {
            classGroups: {
                'font-size': [
                    {
                        text: [(value: string) => value.startsWith('preset')],
                    }
                ]
            }
        }
    }
})