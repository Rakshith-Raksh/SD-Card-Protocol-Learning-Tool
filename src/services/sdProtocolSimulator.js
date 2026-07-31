export function simulateSDResponse(command) {

    switch(command){

        case "CMD0":
            return {
                response:"R1",
                raw:"0x00000001",
                state:"IDLE",
                crc:"PASS",
                error:"NONE",
                time:"0.8 ms"
            }

        case "CMD8":
            return{
                response:"R7",
                raw:"0x000001AA",
                state:"IDLE",
                crc:"PASS",
                error:"NONE",
                time:"1.1 ms"
            }

        case "CMD17":
            return{
                response:"R1",
                raw:"0x00900000",
                state:"TRANSFER",
                crc:"PASS",
                error:"NONE",
                time:"1.4 ms"
            }

        case "CMD24":
            return{
                response:"R1",
                raw:"0x00900000",
                state:"PROGRAM",
                crc:"PASS",
                error:"NONE",
                time:"1.8 ms"
            }

        default:

            return{

                response:"R1",
                raw:"0x00000000",
                state:"READY",
                crc:"PASS",
                error:"NONE",
                time:"1.0 ms"

            }

    }

}