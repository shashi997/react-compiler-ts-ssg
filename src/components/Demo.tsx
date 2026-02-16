import Demo2 from "./Demo2"

const Demo = () => {
  console.log('demo component rendered')
  return (
    <div>demo component to check re render happening or not

      <Demo2 />
    </div>
  )
}

export default Demo