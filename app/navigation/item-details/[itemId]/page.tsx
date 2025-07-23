

interface PageProps{
    params: {itemId: any };
}
export default function Page({params}: PageProps)
{
    console.log(params.itemId)
    return(
    <p>item details Page</p>

    );
}