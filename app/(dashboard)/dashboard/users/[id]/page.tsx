
interface Props {
  params: Promise<{
    id: string
  }>
}

const Page = async ({ params }: Props) => {
  const { id } = await params
  
  return (
    <div>User Profile: {id}</div>
  )
}

export default Page