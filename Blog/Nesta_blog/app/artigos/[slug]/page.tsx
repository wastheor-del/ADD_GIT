import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getArtigoPorSlug, getTodoArtigos } from '../../../lib/atigos';



export const dynamicParams = false;

interface PageProps{
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    const artigos = await getTodoArtigos();

    return artigos.map((artigo) => ({
        slug: artigo.slug,
    }));
}

export async function generateMetadata({params}: PageProps): Promise<Metadata> {
    const { slug } = await params;
    const artigo = await getArtigoPorSlug(slug);

    if (!artigo){
        return{
            title: 'Artigo não encontrado | Nutrição & Bem-Estar',
        };
    }

    return{
        title: `${artigo.titulo} | Nutrição & Bem-Estar`,
        description: artigo.resumo,
        authors: [{ name: artigo.autor}],
    };
    
}

export default async function ArtigoPage({ params }: PageProps){
    const { slug } = await params;
    const artigo = await getArtigoPorSlug(slug);

    if (!artigo){
        notFound();
    }

    return(
        <main className='max-w-3xl mx-auto px-6 py-12'>
            <nav className='mb-8'>
                <Link href='/' className='text-sm text-emerald-700 hover:underline'>
                    ← voltar para todos os artigos
                </Link>
            </nav>

            <article>
                <header className='mb-8 border-b pb-6'>
                    <h1 className='text-3xl sm:text-4xl font-bold tracking-tight mb-4'>
                        {artigo.titulo}
                    </h1>
                    
                    <div className='text-sm text-gray-600'>
                        Por <strong>{artigo.autor}</strong> Publicado em {' '}
                        <time dateTime={artigo.dataPublicacao}>
                            {new Date(artigo.dataPublicacao).toLocaleDateString('pt-BR',{
                                timeZone: 'UTC',
                            })}
                        </time>
                    </div>
                </header>

                <div className='text-gray-800 leading-relaxed space-y-4 text-lg'>
                    <p>{artigo.conteudo}</p>
                </div>
            </article>

        </main>

    );
}
