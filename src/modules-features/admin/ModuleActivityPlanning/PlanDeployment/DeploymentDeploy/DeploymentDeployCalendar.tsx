import { IEvent } from "@/interfaces/event";
import dayGridPlugin from '@fullcalendar/daygrid';
import FullCalendar from '@fullcalendar/react';
import timeGridPlugin from '@fullcalendar/timegrid';
import { Box, Card, Group, Stack, Tooltip, useMantineColorScheme } from "@mantine/core";
import { MyHtmlWrapper } from "aq-fe-framework/components";
import { useMemo } from "react";

interface CalendarProps {
    data: IEvent[];
    isRequiredHidden: boolean;
}

export default function DeploymentDeployCalendar({ data, isRequiredHidden }: CalendarProps) {
    const { colorScheme } = useMantineColorScheme();

    const events = useMemo(() => {
        // Filter events based on isRequired flag
        const filteredEvents = isRequiredHidden
            ? data.filter(event => !event.isRequired)
            : data;

        // Convert to FullCalendar event format
        return filteredEvents.map(event => ({
            id: String(event.id),
            title: event.name || '',
            start: new Date(event.startDate!).toISOString(),
            end: new Date(event.endDate!).toISOString(),
            color: '#FF6B6B',
            extendedProps: {
                rawData: event
            }
        }));
    }, [data, isRequiredHidden]);

    return (
        <Card mt={20}>
            <style>
                {`
                    .fc {
                        background-color: ${colorScheme === 'dark' ? '#1A1B1E' : 'white'};
                        color: ${colorScheme === 'dark' ? '#C1C2C5' : 'inherit'};
                        font-family: -apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif,Apple Color Emoji,Segoe UI Emoji;
                    }
                    .fc .fc-toolbar {
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        margin-bottom: 16px !important;
                    }
                    .fc .fc-toolbar-title {
                        font-size: 16px;
                        font-weight: 500;
                    }
                    .fc .fc-button {
                        background-color: transparent !important;
                        border-color: #dee2e6 !important;
                        color: ${colorScheme === 'dark' ? '#C1C2C5' : 'inherit'} !important;
                    }
                    .fc .fc-button:hover {
                        background-color: ${colorScheme === 'dark' ? '#2C2E33' : '#f8f9fa'} !important;
                    }
                    .fc .fc-button-primary:not(:disabled).fc-button-active {
                        background-color: #44A8FA !important;
                        border-color: transparent !important;
                        color: white !important;
                    }
                    .fc th {
                        background-color: ${colorScheme === 'dark' ? '#2C2E33' : '#f8f9fa'};
                        color: ${colorScheme === 'dark' ? '#C1C2C5' : 'inherit'};
                        font-weight: 500 !important;
                    }
                    .fc td {
                        min-height: 100px !important;
                    }
                    .fc .fc-daygrid-day-top {
                        justify-content: center;
                    }
                    .fc .fc-day-other .fc-daygrid-day-top {
                        opacity: 0.5;
                    }
                    .fc-daygrid-day.fc-day-today {
                        background-color: ${colorScheme === 'dark' ? '#1A1B1E' : '#E5F7FE'} !important;
                        font-weight: 500 !important;
                        color: #44A0F8 !important;
                    }
                    .fc-col-header-cell.fc-day-today {
                        background-color: ${colorScheme === 'dark' ? '#1A1B1E' : '#E5F7FE'} !important;
                        color: #44A0F8 !important;
                    }
                    .fc .fc-daygrid-day-events {
                        margin-top: 4px !important;
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                        display: none;
                    }
                    .fc-daygrid-day-number {
                        width: 100% !important;
                        cursor: pointer;
                    }
                    .event-count {
                        background-color: #EC777E;
                        color: white;
                        width: 24px;
                        height: 24px;
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        font-size: 12px;
                        font-weight: 500;
                    }
                    .event-dots {
                        display: flex;
                        flex-wrap: wrap;
                        justify-content: flex-start;
                        gap: 2px;
                        margin-top: 4px;
                    }
                    .event-dot {
                        width: 8px;
                        height: 8px;
                        border-radius: 50%;
                        background-color: #EC777E;
                    }
                    .fc-timegrid-slot {
                        height: 40px !important;
                    }
                    .fc-timegrid-slot-label {
                        font-size: 12px;
                    }
                    .fc-col-header-cell {
                        background-color: ${colorScheme === 'dark' ? '#2C2E33' : '#f8f9fa'};
                        padding: 8px !important;
                    }
                    .fc-timegrid-axis {
                        padding: 8px !important;
                        background-color: ${colorScheme === 'dark' ? '#2C2E33' : '#f8f9fa'};
                    }
                    .fc-timegrid-event {
                        margin: 1px 0;
                        border-radius: 4px;
                        padding: 2px 4px;
                        background-color: #FF6B6B !important;
                        border-color: #FF6B6B !important;
                    }
                    .fc-v-event {                      
                        background-color: #FAE3E3 !important;
                        border-color: #FF6B6B !important;
                    }

                    /* Styles cho day view */
                    .fc-timeGridDay-view .fc-col-header-cell {
                        text-align: center !important;
                        padding: 12px 8px !important;
                    }

                    .fc-timeGridDay-view .fc-timegrid-slot {
                        height: 40px !important;
                    }

                    /* Fix full width cho events */
                    .fc .fc-timegrid-col.fc-day {
                        // width: 100% !important;
                        // max-width: 100% !important;
                    }
                    
                    .fc-timegrid-event-harness {
                        
                    }

                    .fc-event {
                        padding: 1 !important;
                    }

                    .fc-event-main{
                        // padding: 1 !important;
                    }

                    .fc-timegrid-event {
                        width: 100% !important;
                        right: 0 !important;
                        left: 0 !important;
                        margin-right: 0 !important;
                    }

                    /* Xóa vùng trống bên phải */
                    .fc-timegrid-cols {
                        width: 100% !important;
                    }
                    
                    .fc .fc-timegrid-col-frame {
                        width: 100% !important;
                        min-width: 100% !important;
                    }

                    /* Đảm bảo các cột có chiều rộng bằng nhau */
                    .fc-timegrid-col {
                        flex: 1 !important;
                        min-width: 0 !important; /* Cho phép co lại nếu cần */
                    }

                    /* Fix cho ngày view */
                    .fc-timeGridDay-view .fc-timegrid-col {
                        width: 100% !important;
                        max-width: none !important;
                    }

                    /* Thêm style để hiển thị header 2 dòng */
                    /* Custom header với thứ ở trên, ngày ở dưới */
                    .fc .fc-col-header-cell-cushion {
                        display: flex !important;
                        flex-direction: column !important;
                        align-items: center !important;
                        padding: 8px 0 !important;
                        gap: 2px !important;
                        text-decoration: none !important;
                        font-size: 15px !important;
                        color: ${colorScheme === 'dark' ? '#C1C2C5' : '#333'} !important;
                    }

                    /* Style cho phần thứ */
                    .fc-day-name {
                        font-weight: 600 !important;
                        font-size: 0.9rem !important;
                        color: ${colorScheme === 'dark' ? '#C1C2C5' : '#333'};
                    }

                    /* Style cho phần ngày */
                    .fc-day-number {
                        font-size: 0.85rem !important;
                        color: ${colorScheme === 'dark' ? '#909296' : '#666'} !important;
                        font-weight: 400 !important;
                    }

                    /* Highlight ngày hiện tại */
                    .fc-col-header-cell.fc-day-today .fc-day-name {
                        color: #44A0F8 !important;
                    }

                    .fc-col-header-cell.fc-day-today .fc-day-number {
                        color: #44A0F8 !important;
                    }

                    /* Border giữa các cột */
                    .fc-timegrid-col {
                        border-right: 1px solid ${colorScheme === 'dark' ? '#2C2E33' : '#dee2e6'} !important;
                    }

                    /* Điều chỉnh khoảng cách giữa các sự kiện */
                    .fc-timegrid-event {
                        margin: 1px 2px !important;
                    }

                    /* Điều chỉnh màu nền cho tuần view */
                    .fc-timegrid-col-frame {
                        background-color: ${colorScheme === 'dark' ? '#1A1B1E' : '#fff'};
                    }

                    /* Thêm padding cho header */
                    .fc-col-header-cell {
                        padding: 0 !important;
                    }

                    /* Ẩn header trong day view */
                    .fc-timeGridDay-view .fc-col-header {
                        display: none !important;
                    }
                    
                    /* Điều chỉnh để không bị lỗi layout khi ẩn header */
                    .fc-timeGridDay-view .fc-timegrid-body {
                        border-top: 1px solid ${colorScheme === 'dark' ? '#2C2E33' : '#dee2e6'};
                    }

                    /* Style mới cho các nút view switcher */
                    .fc-button-group {
                        display: flex !important;
                        border-radius: 6px !important;
                        overflow: hidden !important;
                        box-shadow: ${colorScheme === 'dark' ? 'none' : '0 1px 3px rgba(0,0,0,0.05)'} !important;
                    }

                    /* Loại bỏ border giữa các nút liền kề */
                    .fc-button-group .fc-button {
                        border-radius: 0 !important;
                        border-right-width: 0 !important;
                        margin: 0 !important;
                        font-weight: 500 !important;
                        min-width: 70px !important;
                        height: 36px !important;
                        font-size: 13px !important;
                        transition: all 0.2s !important;
                    }

                    /* Border cho nút cuối cùng */
                    .fc-button-group .fc-button:last-child {
                        border-right-width: 1px !important;
                        border-top-right-radius: 6px !important;
                        border-bottom-right-radius: 6px !important;
                    }

                    /* Border cho nút đầu tiên */
                    .fc-button-group .fc-button:first-child {
                        border-top-left-radius: 6px !important;
                        border-bottom-left-radius: 6px !important;
                    }

                    /* Style cho nút active */
                    .fc-button-group .fc-button-active {
                        background-color: #339af0 !important;
                        border-color: #339af0 !important;
                        color: white !important;
                        font-weight: 600 !important;
                        box-shadow: ${colorScheme === 'dark' ? 'none' : '0 2px 5px rgba(51,154,240,0.2)'} !important;
                        z-index: 2 !important;
                    }

                    /* Hover effect */
                    .fc-button-group .fc-button:hover:not(.fc-button-active) {
                        background-color: ${colorScheme === 'dark' ? '#373A40' : '#f8f9fa'} !important;
                        z-index: 1 !important;
                    }

                    /* Style cho nút today */
                    .fc-today-button {
                        background-color: ${colorScheme === 'dark' ? '#25262b' : 'white'} !important;
                        border: 1px solid ${colorScheme === 'dark' ? '#373a40' : '#dee2e6'} !important;
                        color: ${colorScheme === 'dark' ? '#C1C2C5' : '#212529'} !important;
                        border-radius: 6px !important;
                        padding: 0 15px !important;
                        font-size: 13px !important;
                        font-weight: 500 !important;
                        height: 36px !important;
                        transition: all 0.2s !important;
                        margin-left: 8px !important;
                    }

                    .fc-today-button:hover {
                        background-color: ${colorScheme === 'dark' ? '#373A40' : '#f8f9fa'} !important;
                    }

                    /* Style cho nút prev/next */
                    .fc-prev-button, .fc-next-button {
                        background-color: ${colorScheme === 'dark' ? '#25262b' : 'white'} !important;
                        border: 1px solid ${colorScheme === 'dark' ? '#373a40' : '#dee2e6'} !important;
                        color: ${colorScheme === 'dark' ? '#C1C2C5' : '#212529'} !important;
                        border-radius: 6px !important;
                        width: 36px !important;
                        height: 36px !important;
                        padding: 0 !important;
                        display: flex !important;
                        align-items: center !important;
                        justify-content: center !important;
                        // transition: all 0.2s !important;
                        margin-right: 4px !important;
                    }

                    .fc-prev-button:hover, .fc-next-button:hover {
                        // background-color: ${colorScheme === 'dark' ? '#373A40' : '#f8f9fa'} !important;
                    }

                    /* Fix toolbar spacing */

                    .fc-toolbar-chunk {
                        display: flex !important;
                        align-items: center !important;
                    }

                    /* Style cho title */
                    .fc-toolbar-title {
                        font-size: 16px !important;
                        font-weight: 600 !important;
                        color: ${colorScheme === 'dark' ? '#C1C2C5' : '#212529'} !important;
                    }
                `}
            </style>
            <FullCalendar
                plugins={[dayGridPlugin, timeGridPlugin]}
                initialView="dayGridMonth"
                events={events}
                height="auto"
                headerToolbar={{
                    left: 'prev,today,next',
                    center: 'title',
                    right: 'dayGridMonth,timeGridWeek,timeGridDay'
                }}
                buttonText={{
                    today: 'Hôm nay',
                    month: 'Tháng',
                    week: 'Tuần',
                    day: 'Ngày'
                }}
                views={{
                    dayGridMonth: {
                        titleFormat: { year: 'numeric', month: 'long' },
                        dayHeaderFormat: { weekday: 'long' } // Hiển thị tên đầy đủ của ngày
                    },
                    timeGridWeek: {
                        titleFormat: { year: 'numeric', month: 'long', day: 'numeric' },
                        // Không đặt dayHeaderFormat ở đây vì sẽ tùy chỉnh bằng hàm bên dưới
                    },
                    timeGridDay: {
                        titleFormat: { year: 'numeric', month: 'long', day: 'numeric' },
                        dayHeaderFormat: { weekday: 'long', day: 'numeric', month: 'numeric' }
                    }
                }}
                dayHeaderContent={(info) => {
                    if (info.view.type === 'timeGridWeek') {
                        const date = info.date;
                        const weekdayNames = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
                        const weekday = weekdayNames[date.getDay()];
                        const formattedDate = `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;

                        return (
                            <div>
                                <div className="fc-day-name">{weekday}</div>
                                <div className="fc-day-number">{formattedDate}</div>
                            </div>
                        );
                    }
                    
                    // Trả về null cho day view để ẩn header
                    if (info.view.type === 'timeGridDay') {
                        return null;
                    }
                    
                    return info.text;
                }}
                locale="vi"
                firstDay={1}
                weekText="Tuần"
                allDayText="Cả ngày"
                moreLinkText="Thêm"
                noEventsText="Không có sự kiện"
                slotMinTime="00:00:00"
                slotMaxTime="24:00:00"
                allDaySlot={false}
                slotDuration="01:00:00"
                eventDisplay="block"
                slotLabelFormat={{
                    hour: '2-digit',
                    minute: '2-digit',
                    hour12: false
                }}
                eventContent={(eventInfo) => {
                    return (
                        <Tooltip
                            style={{cursor: "pointer"}}
                            label={
                                <Box style={{ maxWidth: 200, whiteSpace: 'pre-line', wordBreak: 'break-word', textAlign: "center" }}>
                                    <MyHtmlWrapper html={eventInfo.event.title} style={{ overflow: "hidden" }} />
                                </Box>
                            }
                        >
                            <div style={{
                                padding: '2px 2px',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                                cursor: "pointer"
                            }}>
                                <div dangerouslySetInnerHTML={{ __html: eventInfo.event.title }} style={{ overflow: "hidden !important", color: "#FF6B6B" }} />
                            </div>
                        </Tooltip>
                    )
                }}
                dayCellContent={info => {
                    // Chỉ custom cell content cho month view
                    if (info.view.type === 'dayGridMonth') {
                        const currentDate = info.date;
                        const dayEvents = events.filter(event => {
                            const eventStart = new Date(event.start);
                            const eventEnd = new Date(event.end);
                            return currentDate >= eventStart && currentDate <= eventEnd;
                        });

                        return (
                            <Stack justify="space-between" mih={90} px={12} py={10}>
                                {/* Luôn hiển thị ngày ở trên cùng */}
                                <Group justify="space-between" align="center">
                                    {dayEvents.length > 0 ? (
                                        <div className="event-count">{dayEvents.length}</div>
                                    ) : (
                                        <div></div> // Div trống để giữ layout
                                    )}
                                    <div>{info.dayNumberText}</div>
                                </Group>
                                
                                {/* Chỉ hiển thị dots khi có events */}
                                {dayEvents.length > 0 && (
                                    <div className="event-dots">
                                        {dayEvents.map((event, i) => (
                                            <Tooltip
                                                key={i}
                                                label={
                                                    <Box style={{ maxWidth: 200, whiteSpace: 'pre-line', wordBreak: 'break-word', textAlign: "center" }}>
                                                        <MyHtmlWrapper html={event.title!} />
                                                    </Box>
                                                }
                                            >
                                                <div className="event-dot" />
                                            </Tooltip>
                                        ))}
                                    </div>
                                )}
                            </Stack>
                        );
                    }
                    return info.dayNumberText;
                }}
                selectable={true}
                select={(info: { start: Date; end: Date }) => {
                    console.log('Date clicked:', info.start);
                }}
            />
        </Card>
    );
}
