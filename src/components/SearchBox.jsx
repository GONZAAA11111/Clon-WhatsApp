import { useSearchParams } from 'react-router-dom'
export default function SearchBox(){
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  function onSubmit(e){ e.preventDefault(); const val = new FormData(e.currentTarget).get('q')?.toString().trim() || ''; setParams(p=>{ if(val) p.set('q',val); else p.delete('q'); return p},{replace:true}) }
  return (<div className="searchWrap"><form role="search" aria-label="Buscar" onSubmit={onSubmit}><input className="searchInput" name="q" placeholder="Buscar un chat o iniciar uno nuevo" defaultValue={q}/></form></div>)
}