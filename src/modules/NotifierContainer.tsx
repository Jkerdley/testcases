import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Notifier } from "../components/Notifier";
import { clearNotification, getNotification } from "../store/taskSlice";

export const NotifierContainer = () => {
  const dispatch = useDispatch();
  const notification = useSelector(getNotification);

  const [currentNotification, setCurrentNotification] = useState("");

   useEffect(() => {
    if (notification) {
      setCurrentNotification(notification);
      const timer = setTimeout(() => {
        setCurrentNotification('');
        dispatch(clearNotification());
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [notification, dispatch]);


  const handleNotifierClose = () => {
    setCurrentNotification('');
    dispatch(clearNotification());
  };

  return (
    <Notifier
      open={Boolean(currentNotification)}
      task={currentNotification}
      onClose={handleNotifierClose}
    />
  );
};
