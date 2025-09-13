
import Card from "./card";


export default function PersonCard({ photo, intro }: { photo: string, intro: string }) {
    return (
        <Card className="flex flex-row">
            <p className="inline-block w-full m-2">{intro}</p>
            <img src={photo} className="s-25 min-h-25 max-h-25 rounded-full p-2 box-border" />
        </Card>
    );
}