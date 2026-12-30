import { z } from "zod"

export const GENDERS = ['male', 'female'] as const;

export const INDUSTRIES = [
  'IT и разработка ПО',
  'Интернет и телеком',
  'Банки и финансы',
  'Страхование',
  'Розничная торговля',
  'Оптовая торговля',
  'Логистика и транспорт',
  'Производство',
  'Строительство и недвижимость',
  'Энергетика и ЖКХ',
  'Нефть и газ',
  'Сельское хозяйство',
  'Медицина и фармацевтика',
  'Образование',
  'Наука и исследования',
  'Медиа и развлечения',
  'Маркетинг и реклама',
  'Туризм и гостиницы',
  'Рестораны и кафе',
  'Госсектор и НКО',
  'Другое',
] as const;

function isDateInBorder(birthDate: Date): boolean {
    const minusDate90: Date = new Date();
    minusDate90.setFullYear(minusDate90.getFullYear()-90);
    const minusDate18: Date = new Date();
    minusDate18.setFullYear(minusDate18.getFullYear()-18);
    return birthDate.valueOf() < minusDate18.valueOf() && birthDate.valueOf() > minusDate90.valueOf();
}

const firstSymbolRegex = /^[А-Я]/
const allSymbolRegex = /^[А-Яа-яЁё\s-]+$/

export const profileFields = z.object({
    lastName: z.string().trim()
        .min(1, "Нужна хотябы одна буква")
        .regex(firstSymbolRegex, "Первый символ должен быть заглавным на кириллице")
        .regex(allSymbolRegex, "Фамилия должна содержать только кириллицу, пробелы или дефисы"),
    firstName: z.string().trim()
        .min(1, "Нужна хотябы одна буква")
        .regex(firstSymbolRegex, "Первый символ должен быть заглавным на кириллице")
        .regex(allSymbolRegex, "Имя должно содержать только кириллицу, пробелы или дефисы"),
    middleName: z.string(),
    noMiddleName: z.boolean(),
    gender: z.string().pipe(z.enum(GENDERS, { error: 'Выберите пол'})),
    birthDate : z.iso.date().refine((date) => {
            return isDateInBorder(new Date(date));
        }, "Вам должно быть от 18 до 90 лет"),
    workplace: z.string().trim(),
    industry: z.string().pipe(z.enum(INDUSTRIES, { error: 'Неверно введённая индустрия' })).optional(),
    officialIncome: z.coerce.number().int("Доход должен быть целым числом").min(1000, "Доход должен быть больше 1000").optional(),
    totalIncome: z.coerce.number().int("Доход должен быть целым числом").min(1000, "Доход должен быть больше 1000").optional(),
    consent: z.boolean().refine((value) => value, "Должна быть установлена"),
})

export const profileSchema = profileFields.superRefine((data, ctx) => {
    if(!data.noMiddleName){
        if(!data.middleName || data.middleName.trim() === ''){
            ctx.addIssue({
                code: "custom",
                message: "Отчество должно быть заполнено",
                path: ['middleName'],
            });
        }
        else{
            if(!firstSymbolRegex.test(data.middleName)){
                ctx.addIssue({
                code: "custom",
                message: "Первый символ должен быть заглавным на кириллице",
                path: ['middleName'],
                });
            }
            if(!allSymbolRegex.test(data.middleName)){
                ctx.addIssue({
                code: "custom",
                message: "Отчество должно содержать только кириллицу, пробелы или дефисы",
                path: ['middleName'],
                });
            }
        }
    }
    if(data.officialIncome && data.totalIncome && data.officialIncome > data.totalIncome){
        ctx.addIssue({
                code: "custom",
                message: "Общий доход должен быть больше или равен оффициальному",
                path: ['totalIncome']
        });
    };
}, {when: () => true })

export type ProfileInput = z.input<typeof profileSchema>;
export type ProfileData = z.output<typeof profileSchema>;