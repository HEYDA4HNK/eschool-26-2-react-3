
export const ErrorScene = ({message} : { message : string }) => {
    return (
        <div className="message-scene">
            {message}
        </div>
    );
}