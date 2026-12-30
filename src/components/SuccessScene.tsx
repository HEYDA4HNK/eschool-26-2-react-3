
export const SuccessScene = ({ data } : { data: any }) => {
    return (
        <pre>{JSON.stringify(data, null, 2)}</pre>
    );
}