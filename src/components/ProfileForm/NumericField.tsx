import { BaseFieldProps } from "../../types/formsTypes.ts"

function ValidateNumber(value: string){
    const pattern: RegExp = /\D/;
    return value.replace(pattern, '');
}

export const NumericField = ({ id, label, error, ...props } : BaseFieldProps) => {
    const errorId = `${id}-error`

    return (
        <label className="text-field" htmlFor={id}>
            <span className="text-field__label">{label}</span>
            <input id={id} aria-invalid={error ? true : false} aria-describedby={errorId} {...props}
            onChange={(e) => {
                        e.target.value = ValidateNumber(e.target.value);
                        if(props.onChange){
                            props.onChange(e);
                        }
                    }}/>
            <span className="error-text" id={errorId} role="alert">{error}</span>
        </label>
    );
}