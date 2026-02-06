import { config } from "dotenv"

config({
    path: `.env.${process.env.NODE_ENV || "development"}.local`,
    quiet: true
})

// export environment variables
export const NODE_ENV: string = process.env.NODE_ENV || "development";
export const PORT: string = process.env.PORT || "3001";
