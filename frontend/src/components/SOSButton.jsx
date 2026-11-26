import api from "../api/axios";

const SOSButton = () => {

    const triggerSOS = async () => {

        navigator.geolocation.getCurrentPosition(

            async (position) => {

                try {

                    await api.post(
                        "/sos",
                        {
                            latitude:
                            position.coords.latitude,

                            longitude:
                            position.coords.longitude,

                            message:
                            "Emergency! I need help."
                        }
                    );

                    alert(
                        "SOS alert sent! SMS and calls are on the way."
                    );

                } catch (error) {

                    console.log(error);

                    alert(
                        "Failed to send SOS"
                    );
                }
            },
            () => {
                alert("Location access is required to send an SOS alert.");
            }
        );
    };

    return (

        <button
            onClick={triggerSOS}
            style={{
                background: "red",
                color: "white",
                padding: "20px",
                border: "none",
                borderRadius: "10px",
                fontSize: "20px",
                cursor: "pointer"
            }}
        >
            🚨 SOS
        </button>

    );
};

export default SOSButton;