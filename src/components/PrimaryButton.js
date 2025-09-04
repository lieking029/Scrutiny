export default function PrimaryButton({text, padding_x}) {
    return (
        <button className={`bg-primary text-white p-${padding_x}`}>{text}</button>
    )
}