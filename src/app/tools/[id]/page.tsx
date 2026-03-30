import ImageConverter from "../../components/ImageConverter";

interface ToolsProps {
    params: {
        id: string;
    }
}

const Tools = async ({ params }: ToolsProps) => {
    const { id } = await params;

    return (
        <div className="bg-main min-h-screen">
            <ImageConverter />
        </div>
    )
}

export default Tools