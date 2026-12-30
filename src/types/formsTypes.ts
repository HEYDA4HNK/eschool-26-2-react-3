import { ComponentProps } from "react"
import { GENDERS } from "../schema"

export type BaseFieldProps = ComponentProps<'input'> & {
    id: string,
    label: string,
    error: string | undefined,
}

export type RadioFieldProps = ComponentProps<'input'> & {
    legend: string,
    options: typeof GENDERS,
    error: string | undefined,
}