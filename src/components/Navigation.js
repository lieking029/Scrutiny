import PrimaryButton from "./PrimaryButton";

export default function Navigation() {
    return (
        <div className="navigation-header">
            <div className="header-title">
                Scrutiny
            </div>
            <div className="common-navigation">
                <ul>
                    <li>Services</li>
                    <li>Projects</li>
                    <li>Contact</li>
                </ul>
            </div>
            <PrimaryButton padding_x={4} text={"Get Started"} />
        </div>
    )
}