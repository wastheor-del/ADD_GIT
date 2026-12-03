import Link from 'next/link';
import { getTodoArtigos } from '../lib/atigos';

export const dynamic = 'force-static';

export default async function Home() {
    const artigo = await getTodoArtigos();

    return (
        <main className='max-w-3xl mx-auto px-6 py-12'>
            <header className='mb-12 border-b pb-6'>
                <h1 className='text-4xl font-bold tracking-tight'>Nutrição & Bem-Estar</h1>
                <p className='text-gray-600 mt-2'>
                    Artigos práticos sobre alimentação saudável, hábitos diários e ciência da nutrição
                </p>
            </header>

            <section className='space-y-8'>
                {artigo.map((artigo) => (
                    <article
                        key={artigo.id}
                        className='border rounded-lg p-6 hover:border-emerald-500 transition'
                    >
                        <div className='text-sm text-gray-500 mb-2'>
                            <span>{artigo.autor}</span> {' '}
                            <time dateTime={artigo.dataPublicacao}>
                                {new Date(artigo.dataPublicacao).toLocaleDateString('pt-BR', {
                                    timeZone: 'UTC',
                                })}
                            </time>
                        </div>

                        <h2 className='text-2xl font-semibold mb-2'>
                            <Link href={`/artigos/${artigo.slug}`} className='hover:underline'>
                                {artigo.titulo}
                            </Link>
                        </h2>
                        
                        <p className='text-gray-700 mb-4'>{artigo.resumo}</p>
                        
                        <Link href={`/artigos/${artigo.slug}`}
                            className='text-sm font-medium text-emerald-700 hover:underline'
                        >
                        
                            Ler artigo completo →
                        </Link>
                    
                    </article>
                ))}

            </section>
        </main>

    );
}