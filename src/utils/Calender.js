// Fix: Install @calcom/embed-react before using this import.
// Run in your terminal:
//   npm install @calcom/embed-react

import Cal, { getCalApi } from "@calcom/embed-react";
import { useEffect } from "react";
export default function MyApp() {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({"namespace":"for-founders-uae"});
      cal("ui", {"cssVarsPerTheme":{"light":{"cal-brand":"#E9E2F5"},"dark":{"cal-brand":"#fafafa"}},"hideEventTypeDetails":false,"layout":"month_view"});
    })();
  }, [])
  return <Cal namespace="for-founders-uae"
    calLink="indic-lancers-indicstartupkit/for-founders-uae"
    style={{width:"100%",height:"100%",overflow:"scroll"}}
    config={{"layout":"month_view"}}
  />;
};
