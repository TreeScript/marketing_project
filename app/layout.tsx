import type { Metadata } from "next";
import StyledComponentsRegistry from "./registry"
import { ThemeProvider } from "styled-components"
import { theme } from "@/styles/theme"
import { GlobalStyle } from "@/styles/GlobalStyle"

export const metadata: Metadata = {
    title: "marketing_project",
    description: "Data-driven marketer playground",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html>
            <body>
                <StyledComponentsRegistry>
                    <ThemeProvider theme={theme}>
                        <GlobalStyle />
                        {children}
                    </ThemeProvider>
                </StyledComponentsRegistry>
            </body>
        </html>
    )
}
