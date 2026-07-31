import { createContext, useState } from "react";

export const ProtocolContext = createContext();

export function ProtocolProvider({ children }) {
    
    const [packet, setPacket] = useState(null);

    const [responsePacket, setResponsePacket] = useState(null);

    return (

        <ProtocolContext.Provider
            value={{
                packet,
                setPacket,
                responsePacket,
                setResponsePacket
            }}
        >

            {children}

        </ProtocolContext.Provider>

    );

}