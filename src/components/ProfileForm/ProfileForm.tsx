import { zodResolver } from "@hookform/resolvers/zod";
import { GENDERS, INDUSTRIES, profileSchema, type ProfileInput, type ProfileData } from "../../schema.ts";
import { useForm } from "react-hook-form";
import { TextField } from "./TextField";
import { RadioGroup } from "./RadioGroup";
import { CheckboxField } from "./CheckboxField";
import { Scenario, submitProfile } from "../../server.ts";
import { Scene } from "../../types/AppTypes.ts";
import { NumericField } from "./NumericField.tsx";

const EMPTY_VALUES = {
    lastName: "",
    firstName: "",
    middleName: "",
    noMiddleName: false,
    gender: "",
    birthDate : "",
    workplace: "",
    industry: "",
    officialIncome: 0,
    totalIncome: 0,
    consent: false,
}


export const ProfileForm = ({ scenario, onResponse } : { scenario : Scenario, onResponse : React.Dispatch<React.SetStateAction<Scene>> }) => {
    const {
        register,
        handleSubmit,
        watch,
        setError,
        formState: { errors, isSubmitting },
    } = useForm<ProfileInput, unknown, ProfileData>({
        resolver: zodResolver(profileSchema),
        defaultValues: EMPTY_VALUES,
        shouldUnregister: true,
    });

    const noMiddleName = watch("noMiddleName");
    const workplace = watch("workplace");

    const onSubmit = async (data: ProfileData) => {
        onResponse({ name: 'idle' });
        const response = await submitProfile(data, scenario);
        switch(response.status){
            case 200:
                onResponse({ name: 'success', data: data })
                break;
            case 400:
                if('message' in response.body){
                    onResponse({ name: 'error', message: response.body.message});
                }
                else{
                    response.body.fields.forEach((value) => setError(value.field, {type: 'server', message: value.message}));
                }
                break;
            case 500:
                onResponse({ name: 'error', message: "Критическая ошибка, попробуйте позже." })
                break;
        }
    }

    const birthError = errors.birthDate?.message;
    const industryError = errors.industry?.message;
    const workplaceNull : boolean = !workplace || workplace.trim() == '';

    return (
        <form className="profile-form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <section className="profile-form__fio">
                <h3>ФИО</h3>
                <div className="profile-form__fio-fields">
                    <TextField id="lastName" error={errors.lastName?.message} label="Фамилия" {...register("lastName")}/>
                    <TextField id="firstName" error={errors.firstName?.message} label="Имя" {...register("firstName")}/>
                    <div className="middle-name-fields">
                        <CheckboxField id="noMiddleName" label="Нет отчества" error={errors.noMiddleName?.message} {...register("noMiddleName", { deps: ['middleName']})}/>
                        <TextField id="middleName" error={errors.middleName?.message} label="Отчество" {...register("middleName", { disabled: noMiddleName})}/>
                    </div>
                </div>
                
            </section>
            <section className="profile-form__other-data">
                <h3>Уточняющая информация</h3>
                <div className="profile-form__other-data-fields">
                    <RadioGroup legend="Пол" options={GENDERS} error={errors.gender?.message} {...register("gender")} />
                    <label className="date-field">
                        <span className="date-field__label">Дата рождения</span>
                        <input aria-invalid={birthError ? true : false} aria-describedby="date-error"  type="date" {...register("birthDate")}/>
                        <span id="date-error" role="alert" className="error-text">{birthError}</span>
                    </label>
                </div>
                
            </section>
            <section className="profile-form__work">
                <h3>Работа</h3>
                <div className="profile-form__work-fields">
                    <TextField id="workPlace" error={errors.workplace?.message} label="Рабочее место" {...register("workplace")}/>
                    {
                        workplaceNull ? <></> : (
                            <>
                                <label htmlFor="industry" className="data-list-field">
                                    <span className="data-list-field__label">Индустрия</span>
                                    <input aria-invalid={industryError ? true : false} aria-describedby="industry-error" id="industry" list="industry-list" {...register('industry')} />
                                    <datalist id="industry-list">
                                        {INDUSTRIES.map((name) => (
                                            <option key={name} value={name} />
                                        ))}
                                    </datalist>
                                    <span id="industry-error" role="alert" className="error-text">{industryError}</span>
                                </label>
                                <NumericField id="officialIncome" error={errors.officialIncome?.message} inputMode="numeric" label="Официальный доход" {...register("officialIncome", { valueAsNumber: true })}/>
                                <NumericField id="totalIncome" error={errors.totalIncome?.message} inputMode="numeric" label="общий доход" {...register("totalIncome", { valueAsNumber: true })}/>
                            </>
                        )
                    }
                </div>
            </section>
            <div className="profile-form__final">
                <CheckboxField id="consent" label="Согласие на обработку персональных данных" error={errors.consent?.message} {...register("consent")}/>
                <button disabled={isSubmitting}>Отправить</button>
            </div>
        </form>
    );
}
