Lista de tarefas - Next.js 15 + Jest

Aplicação de tarefas em Next.js e TypeScripy

estrutura
approuter/
|-app/page.tsx
|-components/NovaTarefa.tsx
|-components/GerenciadorTarefas.tsx
|-hooks/useContadorDeTarefas.ts
|-pages/tarefasMock.ts
|-tests/

Instalação e execução

cd pasta
npm install
npm install -D jest jest-environment-jsdom @testing-library/react @testing-library/dom @testing-library/jest-dom @types/jest ts-node

npm run dev

Testes de execução

npm test

Enviando para o git 

pass