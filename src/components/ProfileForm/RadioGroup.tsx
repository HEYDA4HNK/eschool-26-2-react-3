import { RadioFieldProps } from "../../types/formsTypes.ts";

export const RadioGroup = ({ legend, options, error, ...props } : RadioFieldProps) => {

    return (
        <div className="radio-group">
            <span className="radio-group__legend">{legend}</span>
            <div className="radio-group__values">
                {options.map((value) => {
                    return (
                        <label className="radio-group__label" key={value}>
                            <input type="radio" value={value} {...props}/>{value}
                        </label>
                    );
                })}
            </div>
            <span className="error-text">{error}</span>
        </div>
        
    );
}