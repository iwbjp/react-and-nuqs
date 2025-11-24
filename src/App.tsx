import { useQueryState, parseAsInteger } from 'nuqs'

function App() {
  const [keyword, setKeyword] = useQueryState('keyword', { defaultValue: '' })
  const [count, setCount] = useQueryState('count', parseAsInteger.withDefault(0))

  return (
    <>
      <input value={keyword || ''} onChange={(e) => setKeyword(e.target.value)} />
      <button onClick={() => setCount(c => (c ?? 0) + 1)}>+1</button>
      <button onClick={() => { setKeyword(null); setCount(null); }}>Clear</button>
      <p>Hello, {keyword || 'World'}!</p>
      <p>Count is {count}</p>
    </>
  )
}

export default App;
