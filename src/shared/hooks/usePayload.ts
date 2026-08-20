import { useGlobalEvents } from "../provider/EventProvider";
import { generateSecrets } from "../utils/generateSecrets";
import { useLocalStorage } from "./useLocalStorage";

export const usePayload = () => {
    const [passKey, setPassKey] = useLocalStorage<string>("passKey", "");
    const [hash, setHash] = useLocalStorage<string>("hash", "");
    const [timeStamp, setTimeStamp] = useLocalStorage<string>("timeStamp", "");
    const { triggerType, isEvent } = useGlobalEvents();
      
    const handleGenerate = () => {
      if (!passKey) {
        const secrets = generateSecrets();
        setPassKey(secrets.passKey);
        setHash(secrets.hash);
        setTimeStamp(secrets.timeStamp);
      }
    };

    if (isEvent) {
      handleGenerate();
    } else null;

    const dataPayload = {
      passKey: passKey,
      trigger: triggerType.toUpperCase(),
      hash: hash,
      timestamp: timeStamp
    };

    const textPayload = `[CIPHERQUEST_500_VERIFICATION] Passkey:\u00A0${dataPayload.passKey} Trigger:\u00A0${dataPayload.trigger} Hash:\u00A0${dataPayload.hash} Timestamp:\u00A0${dataPayload.timestamp}`;

    const formatedPasskey = (text: string) => {
      return text.split(' ').join("\n");
    };

    return {
        textPayload: formatedPasskey(textPayload),
        triggerType: triggerType,
        passKey: dataPayload.passKey,
    };
};