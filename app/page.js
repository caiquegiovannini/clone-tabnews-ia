const nomes = ["Ana Souza", "Bruno Lima", "Carla Mendes", "Diego Rocha"];

export default function Home() {
  return (
    <>
      <h1>Lista de Nomes</h1>
      <ul>
        {nomes.map((nome) => (
          <li key={nome}>{nome}</li>
        ))}
      </ul>
    </>
  );
}
