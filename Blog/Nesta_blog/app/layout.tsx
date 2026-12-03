import './globals.css'
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: 'Nutrição & Bem Estar | Blog sobre Alimentação',
    description:'Dicas práticas, receitas equilibradas e ciência da nutrição para o seu dia a dia',
};

export default function RootLayout({
    children,
}:{
    children: React.ReactNode;
}) {
    return(
        <html lang="pt-BR">
            <body className="bg-white text-gray-900 antialiased">{children}</body>
        </html>
    );
}