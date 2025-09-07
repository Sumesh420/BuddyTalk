import { styled } from "@mui/material";

export const VisuallyHiddenInput=styled("input")({
    position:"absolute",
    clip:"rect(0 0 0 0)",
    border:0,
    height:1,
    width:1,
    margin:-1,
    overflow:"hidden",
    whiteSpace:"nowrap"
})