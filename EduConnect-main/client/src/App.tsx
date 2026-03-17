import React from "react";
import { ChakraProvider } from "@chakra-ui/react";
import theme from "./theme";
import { AuthProvider } from "./context/AuthContext";
import { MeetingsProvider } from "./context/MeetingsContext";
import MediaServiceProvider from "./module/media/MediaServiceProvider";
import { MeetingServiceProvider } from "./module/meeting/MeetingProvider";
import { MemberServiceProvider } from "./module/members/MemberServiceProvider";
import RTCProvider from "./module/rtc/RtcProvider";
import AppRoutes from "./routes/app-routes";

function App() {
  return (
    <ChakraProvider theme={theme}>
      <AuthProvider>
        <MeetingsProvider>
          <MediaServiceProvider>
            <MemberServiceProvider>
              <MeetingServiceProvider>
                <RTCProvider>
                  <AppRoutes />
                </RTCProvider>
              </MeetingServiceProvider>
            </MemberServiceProvider>
          </MediaServiceProvider>
        </MeetingsProvider>
      </AuthProvider>
    </ChakraProvider>
  );
}

export default App;
