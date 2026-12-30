import type { ProfileData } from './schema';

// Каким будет ответ: выбирается переключателем на странице
export type Scenario = 'ok' | 'retry' | 'error' | 'fail';

// Ошибка одного поля: field - имя поля формы, message - текст с сервера
export type ServerFieldError = { field: keyof ProfileData; message: string };

export type ServerResponse =
  | { status: 200 }
  | { status: 400; body: { status: 'error'; message: string } }
  | { status: 400; body: { status: 'retry'; fields: ServerFieldError[] } }
  | { status: 500 };

export const submitProfile = (data: ProfileData, scenario: Scenario): Promise<ServerResponse> => {

    console.log(data);
    const promise = new Promise<ServerResponse>((resolve) =>{
        setTimeout(() => {
            let result : ServerResponse;
            switch(scenario){
                case 'ok':
                    result = { status: 200 }
                    break;
                case 'retry':
                    result = {
                        status: 400,
                        body: {
                            status: 'retry',
                            fields: [
                                {
                                    field: 'workplace',
                                    message: "Организация не найдена в ЕГРЮЛ"
                                },
                                {
                                    field: 'totalIncome',
                                    message: "Вы нищий"
                                },
                                {
                                    field: 'middleName',
                                    message: "Нам не нравится ваше отчество"
                                }
                            ]
                        }
                    }
                    break;
                case 'error':
                    result = {
                        status: 400,
                        body: {
                            status: 'error',
                            message: "Вы исчерпали лимит запросов за день"
                        }
                    }
                    break;
                case 'fail':
                    result = { status: 500 }
                    break;
            }
            resolve(result);
        }, 1000)
    })
    return promise;
};

