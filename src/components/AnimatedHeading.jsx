export default function AnimatedHeading({ text, accent, multiline = false }) {
  let index = 0;
  const words = (value, highlighted) => value.split(' ').map((word, i) => <span className={`heading-word${highlighted ? ' heading-word--accent' : ''}`} key={`${value}-${i}`}><span style={{'--word-order':index++}}>{word}</span></span>);
  return <h2 className="animated-heading reveal" aria-label={`${text} ${accent}`}>
    <span aria-hidden="true">{words(text,false)}{multiline ? <br/> : null}{words(accent,true)}</span>
  </h2>;
}
