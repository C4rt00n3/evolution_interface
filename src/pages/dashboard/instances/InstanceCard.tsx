// src/components/instances/InstanceCard.tsx
import { type JSX } from "react";
import {
    Box,
    Card,
    CardContent,
    Typography,
    IconButton,
    Avatar,
    Chip,
    Link as MuiLink,
    Button as MuiButton,
    useTheme
} from "@mui/material";
import type { InstanceCardProps, InstanceStatus } from "../../../types";
import { MdContentCopy, MdDelete, MdSettingsInputComponent, MdVisibility } from "react-icons/md";
import { IoPeopleSharp } from "react-icons/io5";
import { AiFillMessage } from "react-icons/ai";

/**
 * Componente que exibe um cartão individual de instância.
 * Contém detalhes da instância, ações e status.
 *
 * @param {InstanceCardProps} props - Propriedades do cartão de instância.
 * @returns {JSX.Element} O elemento JSX do cartão de instância.
 */
export const InstanceCard = ({
    instance,
    onViewDashboard,
    onCopyApiKey,
    onViewApiKey,
    onDeleteInstance,
}: InstanceCardProps): JSX.Element => {
    const theme = useTheme();

    // Define a cor do Chip de status
    const getStatusColor = (status: InstanceStatus) => {
        switch (status) {
            case 'Conectado': return 'success';
            case 'Desconectado': return 'error';
            case 'Processando': return 'info';
            case 'Erro': return 'warning';
            default: return 'default';
        }
    };

    return (
        <Card sx={{ display: 'flex', flexDirection: 'column', borderRadius: 2, boxShadow: theme.shadows[2] }}>
            <CardContent sx={{ pb: 1, '&:last-child': { pb: 1 } }}> {/* Ajusta padding bottom */}
                {/* Cabeçalho do Card: Nome da Instância e Botão de Configurações */}
                <MuiLink
                    href={`/manager/instance/${instance.id}/dashboard`}
                    onClick={(e) => { e.preventDefault(); onViewDashboard(instance.id); }}
                    sx={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}
                >
                    <Typography variant="h6" component="h3" sx={{ flexGrow: 1, textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                        {instance.name}
                    </Typography>
                    <IconButton sx={{ ml: 1, color: theme.palette.text.secondary }}>
                        <MdSettingsInputComponent fontSize="small" />
                    </IconButton>
                </MuiLink>

                {/* API Key */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, bgcolor: theme.palette.action.hover, borderRadius: 1, px: 1, py: 0.5 }}>
                    <Typography variant="body2" component="pre" sx={{ flexGrow: 1, textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}>
                        ************-****-****-************ {/* API Key mascarada */}
                    </Typography>
                    <IconButton size="small" onClick={() => onCopyApiKey(instance.apiKey)} aria-label="Copiar API Key">
                        <MdContentCopy />
                    </IconButton>
                    <IconButton size="small" onClick={() => onViewApiKey(instance.apiKey)} aria-label="Visualizar API Key">
                        <MdVisibility />
                    </IconButton>
                </Box>

                {/* Informações do Usuário da Instância */}
                <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', my: 2 }}>
                    <Box sx={{ display: 'flex', flexGrow: 1, gap: 1.5, alignItems: 'center' }}>
                        <Avatar src={instance.profilePicUrl} alt={instance.userName} />
                        <Box>
                            <Typography variant="body1" component="strong">{instance.userName}</Typography>
                            <Typography variant="body2" color="text.secondary">{instance.userPhoneNumber}</Typography>
                        </Box>
                    </Box>
                    <Box sx={{ display: 'flex', gap: 3, alignItems: 'center', mt: { xs: 1.5, sm: 0 } }}>
                        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.5 }}>
                            <IoPeopleSharp color={theme.palette.text.secondary }/>
                            <Typography variant="caption">{instance.totalUsers.toLocaleString()}</Typography>
                        </Box>
                        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.5 }}>
                            <AiFillMessage  color={  theme.palette.text.secondary } fontSize="small" />
                            <Typography variant="caption">{instance.totalMessages.toLocaleString()}</Typography>
                        </Box>
                    </Box>
                </Box>
            </CardContent>

            {/* Rodapé do Card: Status e Botão de Excluir */}
            <Box sx={{ p: 2, pt: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: `1px solid ${theme.palette.divider}` }}>
                <Chip label={instance.status} color={getStatusColor(instance.status)} size="small" />
                <MuiButton
                    variant="contained"
                    color="error"
                    size="small"
                    onClick={() => onDeleteInstance(instance.id)}
                    startIcon={<MdDelete />}
                >
                    Excluir
                </MuiButton>
            </Box>
        </Card>
    );
};