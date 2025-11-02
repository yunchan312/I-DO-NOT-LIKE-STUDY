import cn from "classnames";

const Toast = ({ success, message }: { success: boolean; message: string }) => {
  return (
    <div className="toast toast-top toast-end animate-fade-out">
      <div className={cn("alert", success ? "alert-success" : "alert-error")}>
        <span>{message}</span>
      </div>
    </div>
  );
};

export default Toast;
