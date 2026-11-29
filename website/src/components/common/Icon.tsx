import { styled } from '../../stitches.config';

interface IconProps {
    name: string
    color?: string
    rotate?: string
    // scale the icon to this height, keeping its proportions
    size?: number
}

interface IconDef {
    name: string
    width: number
    height: number
    viewBox: string
    path: string
    strokeWidth?: number
}

const icons: IconDef[] = [
    {
        name: 'arrow',
        width: 12,
        height: 13,
        viewBox: '0 -1 12 13',
        path: 'M6 -1C6.55228 -1 7 -0.552285 7 0V8.58579L10.2929 5.29289C10.6834 4.90237 11.3166 4.90237 11.7071 5.29289C12.0976 5.68342 12.0976 6.31658 11.7071 6.70711L6.70711 11.7071C6.31658 12.0976 5.68342 12.0976 5.29289 11.7071L0.292893 6.70711C-0.0976311 6.31658 -0.0976311 5.68342 0.292893 5.29289C0.683417 4.90237 1.31658 4.90237 1.70711 5.29289L5 8.58579V0C5 -0.552285 5.44772 -1 6 -1Z',
    },
    {
        name: 'chevron',
        width: 10,
        height: 6,
        viewBox: '0 0 10 6',
        path: 'M0.46967 0.46967C0.762563 0.176777 1.23744 0.176777 1.53033 0.46967L5 3.93934L8.46967 0.46967C8.76256 0.176777 9.23744 0.176777 9.53033 0.46967C9.82322 0.762563 9.82322 1.23744 9.53033 1.53033L5.53033 5.53033C5.23744 5.82322 4.76256 5.82322 4.46967 5.53033L0.46967 1.53033C0.176777 1.23744 0.176777 0.762563 0.46967 0.46967Z',
    },
    {
        // design system: play (drawn pointing up; rotate 90 for play)
        name: 'play',
        width: 14.465,
        height: 12.7281,
        viewBox: '0 0 14.465 12.7281',
        path: 'M8.60468 2.34373L12.7795 9.30524C13.2551 10.0983 13.4929 10.4948 13.4624 10.8211C13.4359 11.1056 13.2889 11.3651 13.0586 11.5342C12.7944 11.7281 12.3321 11.7281 11.4073 11.7281L3.05769 11.7281C2.13294 11.7281 1.67057 11.7281 1.40644 11.5342C1.17612 11.3651 1.02914 11.1056 1.00258 10.8211C0.972115 10.4948 1.20992 10.0983 1.68552 9.30524L5.86034 2.34373C6.3129 1.58908 6.53919 1.21175 6.83185 1.08377C7.08728 0.972075 7.37774 0.972075 7.63317 1.08377C7.92584 1.21175 8.15212 1.58908 8.60468 2.34373Z',
        strokeWidth: 2,
    },
    {
        // design system: book
        name: 'book',
        width: 18,
        height: 15.9176,
        viewBox: '0 0 18 15.9176',
        path: 'M9 2.9176C9 2.9176 7.73345 1.65105 4.19244 1.13375C3.24295 0.995043 2.7682 0.925689 2.27734 1.11591C1.88352 1.26852 1.46712 1.62851 1.25918 1.99613C1 2.45435 1 3.00876 1 4.1176V9.97317C1 11.005 1 11.5209 1.17427 11.9106C1.33744 12.2754 1.55588 12.5343 1.88808 12.7565C2.24289 12.9938 2.80262 13.0893 3.92209 13.2803C7.66921 13.9195 9 14.9176 9 14.9176C9 14.9176 10.2666 13.651 13.8076 13.1338L13.8076 13.1337C15.0818 12.9476 15.7189 12.8545 16.0839 12.6191C16.4389 12.3902 16.6446 12.1522 16.8198 11.7679C17 11.3727 17 10.821 17 9.7176V4.1176C17 3.00876 17 2.45435 16.7408 1.99613C16.5329 1.62851 16.1165 1.26852 15.7227 1.11591C15.2318 0.925689 14.7571 0.995043 13.8076 1.13375C10.2666 1.65105 9 2.9176 9 2.9176ZM9 14.9176V2.9176',
        strokeWidth: 2,
    },
    {
        // design system: check
        name: 'check',
        width: 14,
        height: 10,
        viewBox: '0 0 14 10',
        path: 'M1 5L5 9L13 1',
        strokeWidth: 2,
    },
    {
        // design system: close
        name: 'close',
        width: 12,
        height: 12,
        viewBox: '0 0 12 12',
        path: 'M11 1L1 11M1 1L6 6L11 11',
        strokeWidth: 2,
    },
    {
        // Riso: headphones (solo)
        name: 'headphones',
        width: 14,
        height: 16,
        viewBox: '0 0 14 16',
        path: 'M9 15V9C9 8.44772 9.44771 8 10 8C10.5523 8 11 8.44772 11 9V11H12V7C12 4.23858 9.76142 2 7 2C4.23858 2 2 4.23858 2 7V11H3V9C3 8.44772 3.44772 8 4 8C4.55228 8 5 8.44772 5 9V15C5 15.5523 4.55228 16 4 16C3.44772 16 3 15.5523 3 15V13H1C0.447715 13 0 12.5523 0 12V7C0 3.13401 3.13401 0 7 0C10.866 0 14 3.13401 14 7V12C14 12.5523 13.5523 13 13 13H11V15C11 15.5523 10.5523 16 10 16C9.44771 16 9 15.5523 9 15Z',
    }
]

const StyledIcon = styled('svg', { flex: 'none', overflow: 'visible' })

const Icon = ({name, color, rotate, size}: IconProps) => {
    const icon = icons.find(item => item.name === name);
    if (!icon) return null;
    const paint = color ? color : 'currentColor';
    const rotation = rotate ? 'rotate(' + rotate + 'deg)' : undefined;
    return (
        <StyledIcon css={{transform: rotation}} width={size ? size * icon.width / icon.height : icon.width} height={size ?? icon.height} viewBox={icon.viewBox} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            {icon.strokeWidth
                ? <path d={icon.path} fill="none" stroke={paint} strokeWidth={icon.strokeWidth} strokeLinecap="round" strokeLinejoin="round"/>
                : <path d={icon.path} fill={paint}/>}
        </StyledIcon>
    )
}

export default Icon
