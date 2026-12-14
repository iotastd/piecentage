export interface PieChartProps{
    labels: string[];
    values: number[];
    locks: boolean[];
    lockMode: boolean;
    editable: boolean;
    animate: boolean;
    onChange: (values: number[]) => void;
    onToggleLock: (index: number) => void;
}
