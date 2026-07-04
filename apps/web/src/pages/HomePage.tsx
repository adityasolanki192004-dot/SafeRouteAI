import {
    Button,
    Card,
    Badge,
    SectionHeader,
} from "../components/ui";

import { useMapStore } from "../store/mapStore";

export default function HomePage() {
    const {
        riskScore,
        setRiskScore,
    } = useMapStore();

    return (
        <div className="space-y-6 p-8">
            <SectionHeader
                title="SafeRoute AI"
                subtitle="AI-powered predictive route safety platform"
            />

            <Card title="Application State">
                <div className="space-y-4">

                    <Badge color="green">
                        Frontend Ready
                    </Badge>

                    <p>
                        Current Risk Score:
                        <strong>
                            {" "}
                            {riskScore}
                        </strong>
                    </p>

                    <Button
                        onClick={() =>
                            setRiskScore(
                                Math.floor(
                                    Math.random() * 100
                                )
                            )
                        }
                    >
                        Generate Risk
                    </Button>

                </div>
            </Card>
        </div>
    );
}