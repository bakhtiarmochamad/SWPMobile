import Svg, { ClipPath, Defs, G, Path, Rect } from "react-native-svg";

const ArrowLeftIcon = ({ size, color }) => {
    let currentColor = color
    if (color == 'white')
        currentColor = '#fff'
    return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <G clipPath="url(#clip0_522_2964)">
                <Path d="M7.828 10.9997H20V12.9997H7.828L13.192 18.3637L11.778 19.7777L4 11.9997L11.778 4.22168L13.192 5.63568L7.828 10.9997Z" fill={currentColor} />
            </G>
            <Defs>
                <ClipPath id="clip0_522_2964">
                    <Rect width={size} height={size} fill={currentColor} />
                </ClipPath>
            </Defs>
        </Svg>
    )
}

const CameraMask = ({ }) => {
    return (
        <Svg width={357} height={569} fill="none">
            <Path
                stroke="#fff"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={8}
                d="M258.157 564.596h42.661c13.774 0 33.709 1.253 43.448-8.487 9.74-9.739 8.487-29.674 8.487-43.448V470M352.752 98.643V55.982c0-13.774 1.2-33.656-8.539-43.395-9.74-9.74-29.622-8.54-43.396-8.54h-42.661M98.643 564.596H55.982c-13.774 0-33.656 1.2-43.395-8.54-9.74-9.739-8.54-29.621-8.54-43.395V470M4.047 98.643V55.982c0-13.774-1.2-33.656 8.54-43.395 9.74-9.74 29.62-8.54 43.395-8.54h42.66"
            />
        </Svg>
    )
}

const CalendarIcon = ({ size, color }) => {
    let currentColor = color
    if (color == 'white')
        currentColor = '#fff'
    return (
        <Svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <Path d="M17 3H21C21.2652 3 21.5196 3.10536 21.7071 3.29289C21.8946 3.48043 22 3.73478 22 4V20C22 20.2652 21.8946 20.5196 21.7071 20.7071C21.5196 20.8946 21.2652 21 21 21H3C2.73478 21 2.48043 20.8946 2.29289 20.7071C2.10536 20.5196 2 20.2652 2 20V4C2 3.73478 2.10536 3.48043 2.29289 3.29289C2.48043 3.10536 2.73478 3 3 3H7V1H9V3H15V1H17V3ZM4 9V19H20V9H4ZM6 13H11V17H6V13Z" fill={currentColor} />
        </Svg>
    )
}

const ArrowDown = ({ }) => {
    return (
        <Svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <G clip-path="url(#clip0_914_1374)">
                <Path d="M10 13.3333L5 8.33334H15L10 13.3333Z" fill="#09121F" />
            </G>
            <Defs>
                <ClipPath id="clip0_914_1374">
                    <Rect width="20" height="20" fill="white" />
                </ClipPath>
            </Defs>
        </Svg>

    )
}

const EyeOffFill = ({ }) => {
    return (
        <Svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <G clip-path="url(#clip0_952_5438)">
                <Path d="M3.76687 4.9453L1.16104 2.3403L2.34021 1.16113L18.8394 17.6611L17.6602 18.8395L14.9019 16.0811C13.4362 17.0108 11.7358 17.5031 10.0002 17.5003C5.50687 17.5003 1.76854 14.267 0.984375 10.0003C1.34273 8.05923 2.31907 6.28605 3.76771 4.9453H3.76687ZM12.2977 13.477L11.0777 12.257C10.6111 12.4802 10.0867 12.5532 9.57682 12.466C9.06695 12.3787 8.59671 12.1354 8.23093 11.7696C7.86515 11.4038 7.62185 10.9336 7.53455 10.4237C7.44726 9.91382 7.52028 9.38943 7.74354 8.9228L6.52354 7.7028C5.9933 8.50404 5.75627 9.46391 5.85257 10.4199C5.94887 11.3758 6.37258 12.2691 7.05197 12.9485C7.73136 13.6279 8.62467 14.0516 9.58063 14.1479C10.5366 14.2442 11.4965 14.0072 12.2977 13.477ZM6.64521 3.13363C7.68437 2.7253 8.81687 2.5003 10.0002 2.5003C14.4935 2.5003 18.2319 5.73363 19.016 10.0003C18.7607 11.3884 18.1868 12.6983 17.3394 13.827L14.1227 10.6103C14.2183 9.96664 14.1617 9.30956 13.9576 8.69168C13.7536 8.0738 13.4076 7.51231 12.9475 7.05219C12.4874 6.59207 11.9259 6.24611 11.308 6.04203C10.6901 5.83795 10.033 5.78142 9.38937 5.87697L6.64521 3.13447V3.13363Z" fill="#09121F" />
            </G>
            <Defs>
                <ClipPath id="clip0_952_5438">
                    <Rect width="20" height="20" fill="white" />
                </ClipPath>
            </Defs>
        </Svg>

    )
}

const EyeFill = ({ }) => {
    return (
        <Svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <G clip-path="url(#clip0_952_1319)">
                <Path d="M0.984375 10C1.76771 5.73333 5.50687 2.5 10.0002 2.5C14.4935 2.5 18.2319 5.73333 19.016 10C18.2327 14.2667 14.4935 17.5 10.0002 17.5C5.50687 17.5 1.76854 14.2667 0.984375 10ZM10.0002 14.1667C11.1053 14.1667 12.1651 13.7277 12.9465 12.9463C13.7279 12.1649 14.1669 11.1051 14.1669 10C14.1669 8.89493 13.7279 7.83512 12.9465 7.05372C12.1651 6.27232 11.1053 5.83333 10.0002 5.83333C8.89514 5.83333 7.83533 6.27232 7.05393 7.05372C6.27253 7.83512 5.83354 8.89493 5.83354 10C5.83354 11.1051 6.27253 12.1649 7.05393 12.9463C7.83533 13.7277 8.89514 14.1667 10.0002 14.1667ZM10.0002 12.5C9.33717 12.5 8.70128 12.2366 8.23244 11.7678C7.7636 11.2989 7.50021 10.663 7.50021 10C7.50021 9.33696 7.7636 8.70107 8.23244 8.23223C8.70128 7.76339 9.33717 7.5 10.0002 7.5C10.6632 7.5 11.2991 7.76339 11.768 8.23223C12.2368 8.70107 12.5002 9.33696 12.5002 10C12.5002 10.663 12.2368 11.2989 11.768 11.7678C11.2991 12.2366 10.6632 12.5 10.0002 12.5Z" fill="#09121F" />
            </G>
            <Defs>
                <ClipPath id="clip0_952_1319">
                    <Rect width="20" height="20" fill="white" />
                </ClipPath>
            </Defs>
        </Svg>

    )
}

const CheckboxCircleFill = ({ }) => {
    return (
        <Svg width="101" height="101" viewBox="0 0 101 101" fill="none" xmlns="http://www.w3.org/2000/svg">
            <G clip-path="url(#clip0_522_10402)">
                <Path d="M50.4997 92.1663C27.4872 92.1663 8.83301 73.5122 8.83301 50.4997C8.83301 27.4872 27.4872 8.83301 50.4997 8.83301C73.5122 8.83301 92.1663 27.4872 92.1663 50.4997C92.1663 73.5122 73.5122 92.1663 50.4997 92.1663ZM46.3455 67.1663L75.8038 37.7038L69.9122 31.8122L46.3455 55.383L34.558 43.5955L28.6663 49.4872L46.3455 67.1663Z" fill="#3ABD60" />
            </G>
            <Defs>
                <ClipPath id="clip0_522_10402">
                    <Rect width="100" height="100" fill="white" transform="translate(0.5 0.5)" />
                </ClipPath>
            </Defs>
        </Svg>

    )
}

const SuccessToastIcon = ({ }) => {
    return (
        <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <G clipPath="url(#clip0_522_4414)">
                <Path d="M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM11.003 16L18.073 8.929L16.659 7.515L11.003 13.172L8.174 10.343L6.76 11.757L11.003 16Z" fill="#3ACA47" />
            </G>
            <Defs>
                <ClipPath id="clip0_522_4414">
                    <Rect width="24" height="24" fill="white" />
                </ClipPath>
            </Defs>
        </Svg>

    )
}

const ErrorToastIcon = ({ }) => {
    return (
        <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <G clipPath="url(#clip0_522_2934)">
                <Path d="M12 22C6.477 22 2 17.523 2 12C2 6.477 6.477 2 12 2C17.523 2 22 6.477 22 12C22 17.523 17.523 22 12 22ZM12 10.586L9.172 7.757L7.757 9.172L10.586 12L7.757 14.828L9.172 16.243L12 13.414L14.828 16.243L16.243 14.828L13.414 12L16.243 9.172L14.828 7.757L12 10.586Z" fill="#CA3A3A" />
            </G>
            <Defs>
                <ClipPath id="clip0_522_2934">
                    <Rect width="24" height="24" fill="white" />
                </ClipPath>
            </Defs>
        </Svg>

    )
}

const MinusIconFaq = ({ }) => {
    return (
        <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <Rect opacity="0.8" x="3" y="10.5" width="18" height="3" rx="1.5" fill="#121212" />
        </Svg>

    )
}

const PlusIconFaq = ({ }) => {
    return (
        <Svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <Rect opacity="0.8" x="3" y="10.5" width="18" height="3" rx="1.5" fill="#007AFF" />
            <Rect opacity="0.8" x="13.5" y="3" width="18" height="3" rx="1.5" transform="rotate(90 13.5 3)" fill="#007AFF" />
        </Svg>


    )
}

export {
    ArrowLeftIcon,
    CameraMask,
    CalendarIcon,
    ArrowDown,
    EyeOffFill,
    EyeFill,
    CheckboxCircleFill,
    SuccessToastIcon,
    ErrorToastIcon,
    MinusIconFaq,
    PlusIconFaq
}