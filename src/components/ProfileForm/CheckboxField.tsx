import { BaseFieldProps } from "../../types/formsTypes.ts";

export const CheckboxField = ({ id, label, error, ...props } : BaseFieldProps) => {
    return (
        <label className="checkbox-field" htmlFor={id}>
            <span className="checkbox-field__label">{label}</span>
            <input aria-invalid={error ? true : false} aria-describedby={`${id}-error`} id={id} {...props} type="checkbox"/>
            
            <span id={`${id}-error`} role="alert" className="error-text">{error}</span>
        </label>
    );
}