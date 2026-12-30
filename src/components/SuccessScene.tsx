
export const SuccessScene = ({ data } : { data: any }) => {
    return (
        <pre className="message-scene">{JSON.stringify(data, null, 2)}</pre>
    );
}