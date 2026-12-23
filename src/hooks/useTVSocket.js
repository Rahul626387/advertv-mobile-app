// import { useEffect } from "react";
// import { socket } from "../services/socket";

// const useTVSocket = (deviceUUID) => {

//   useEffect(() => {
//     if (!deviceUUID) return;

//     // Connect TV
//     if (!socket.connected) {
//       socket.connect();
//     }

//     const handleConnect = () => {
//       console.log("TV Connected:", socket.id);

//       socket.emit("device:connect", {
//         device_uuid: deviceUUID,
//       });
//     };

//     const handleDeviceStatus = (data) => {
//       console.log("Device Status:", data);
//     };

//     socket.on("connect", handleConnect);
//     socket.on("device:status", handleDeviceStatus);

//     // Already connected
//     if (socket.connected) {
//       handleConnect();
//     }

//     // Heartbeat every 20 seconds
//     const heartbeat = setInterval(() => {
//       if (socket.connected) {
//         socket.emit("device:heartbeat");
//       }
//     }, 20000);

//     return () => {
//       clearInterval(heartbeat);

//       socket.off("connect", handleConnect);
//       socket.off("device:status", handleDeviceStatus);
//     };

//   }, [deviceUUID]);
// };

// export default useTVSocket;





import { useEffect } from "react";
import { connectDeviceSocket, disconnectDeviceSocket } from "../services/socket";

const useTVSocket = (deviceUUID) => {
  useEffect(() => {
    if (!deviceUUID) return;

    const handleStatus = (data) => {
      console.log("TV Connection Status:", data);
    };

    connectDeviceSocket(deviceUUID, handleStatus);

    return () => {
      disconnectDeviceSocket();
    };
  }, [deviceUUID]);
};

export default useTVSocket;
