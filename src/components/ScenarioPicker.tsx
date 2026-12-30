import { Scenario } from "../server";

export const ScenarioPicker = ({value, onChange} : {value: Scenario, onChange: React.Dispatch<React.SetStateAction<Scenario>>}) => {

    const allScenario : Scenario[] = ['ok', 'error', 'fail', 'retry'] 

    return (
        <div className="scenario-picker">
            <h3>HOMEWORK3</h3>
            <div className="scenario-radios">
                {allScenario.map((scenario) => {
                    return (
                        <label key={scenario} htmlFor={`${scenario}-radio`}>
                            <input id={`${scenario}-radio`} type="radio" value={scenario} checked={value==scenario} onChange={() => onChange(scenario)}/>
                            <span>{scenario}</span>
                        </label>
                    )
                })}
            </div>
            <div>

            </div>
        </div>
    );
}