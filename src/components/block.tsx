
interface BlockProps {
  value?: string | null
  onClick?: () => void
  highlight?: 'winner'
}

export function Block(props: BlockProps) {
  return (
    <div
      className={props.highlight === 'winner' ? 'block blockWinner' : 'block'}
      onClick={props.onClick}
    >
      {props.value}
    </div>
  )
}

