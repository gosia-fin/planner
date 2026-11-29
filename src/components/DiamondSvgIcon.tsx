import SvgIcon, { type SvgIconProps } from '@mui/material/SvgIcon'

export const DiamondSvgIcon = (props: SvgIconProps) => {
  return (
    <SvgIcon viewBox="0 0 24 24" {...props}>
      <path d="M12 2L22 12L12 22L2 12Z" />
    </SvgIcon>
  )
}
