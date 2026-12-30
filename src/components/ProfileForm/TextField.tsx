import { BaseFieldProps } from "../../types/formsTypes.ts"

export const TextField = ({ id, label, error, ...props } : BaseFieldProps) => {
    const errorId = `${id}-error`
    return (
        <label className="text-field" htmlFor={id}>
            <span className="text-field__label">{label}</span>
            <input id={id} aria-invalid={error ? true : false} aria-describedby={errorId} {...props}/>
            <span className="error-text" id={errorId} role="alert">{error}</span>
        </label>
    );
}