import {createRoot} from "react-dom/client";
import {AttributionConsent} from "../components/attribution-consent";

const host = document.createElement("div");
host.id = "osmu-measurement";
document.body.append(host);
createRoot(host).render(<AttributionConsent/>);
