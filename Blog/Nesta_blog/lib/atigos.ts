import fs from 'fs/promises';
import path from 'path';
import slugify from 'slugify';

export interface ArtigoRaw{
    id: string;
    titulo: string;
    resumo: string;
    autor: string;
    dataPublicacao: string;
    conteudo: string;
}

export interface Artigo extends ArtigoRaw{
    slug: string;
}

const caminhoArquivo = path.join(process.cwd(), 'data', 'artigos.json');

export async function getTodoArtigos(): Promise<Artigo[]> {
    const arquivo = await fs.readFile(caminhoArquivo, 'utf-8');
    const artigos: ArtigoRaw[] = JSON.parse(arquivo);

    return artigos.map((artigo) =>({
        ...artigo,
        slug: slugify(artigo.titulo, {lower: true, strict: true}),
    }));
}

export async function getArtigoPorSlug(slug: string): Promise<Artigo | undefined> {
    const artigos = await getTodoArtigos();
    return artigos.find((artigo) => artigo.slug === slug);
}