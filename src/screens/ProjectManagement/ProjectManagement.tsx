import {
  CalendarIcon,
  CheckSquareIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  FolderIcon,
  HomeIcon,
  LightbulbIcon,
  MenuIcon,
  MessageCircleIcon,
  MessageSquareIcon,
  MoreHorizontalIcon,
  PlayIcon,
  PlusIcon,
  SearchIcon,
  SettingsIcon,
  UsersIcon,
} from "lucide-react";
import React from "react";
import { DragDropContext, DropResult } from 'react-beautiful-dnd';
import { useDispatch } from 'react-redux';
import { reorderTasks } from '../../store/tasksSlice';
import { useFilteredTasks } from '../../hooks/useFilteredTasks';
import { KanbanColumn } from '../../components/KanbanColumn';
import { FilterBar } from '../../components/FilterBar';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../components/ui/avatar";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Separator } from "../../components/ui/separator";

export const ProjectManagement = (): JSX.Element => {
  const dispatch = useDispatch();
  const { tasksByStatus } = useFilteredTasks();

  const sidebarItems = [
    { icon: HomeIcon, label: "Home", active: false },
    { icon: MessageSquareIcon, label: "Messages", active: false },
    { icon: CheckSquareIcon, label: "Tasks", active: false },
    { icon: UsersIcon, label: "Members", active: false },
    { icon: SettingsIcon, label: "Settings", active: false },
  ];

  const projects = [
    { name: "Mobile App", color: "bg-[#7ac555]", active: true },
    { name: "Website Redesign", color: "bg-[#ffa500]", active: false },
    { name: "Design System", color: "bg-[#e4ccfd]", active: false },
    { name: "Wireframes", color: "bg-[#76a4ea]", active: false },
  ];

  const teamMembers = [
    { src: "/ellipse-12-8.png", alt: "Team member 1" },
    { src: "/ellipse-12-3.png", alt: "Team member 2" },
    { src: "/ellipse-15-7.png", alt: "Team member 3" },
    { src: "/ellipse-13-8.png", alt: "Team member 4" },
  ];

  const handleDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result;

    if (!destination) {
      return;
    }

    if (
      destination.droppableId === source.droppableId &&
      destination.index === source.index
    ) {
      return;
    }

    dispatch(reorderTasks({
      sourceIndex: source.index,
      destinationIndex: destination.index,
      sourceStatus: source.droppableId as any,
      destinationStatus: destination.droppableId as any,
    }));
  };

  return (
    <div className="bg-[#e6e7e9] w-full min-w-[1600px] min-h-[1200px] flex">
      {/* Left Sidebar */}
      <aside className="w-[330px] bg-white rounded-r-[30px] shadow-[0px_44px_84px_6px_#d8d9db] relative">
        {/* Logo and Navigation */}
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <img
              className="w-6 h-6"
              alt="Logo"
              src="/vuesax-bulk-colorfilter.svg"
            />
            <h1 className="[font-family:'Inter',Helvetica] font-semibold text-[#0d062d] text-xl">
              Project M.
            </h1>
            <Button variant="ghost" size="sm" className="ml-auto p-1 h-auto">
              <ChevronLeftIcon className="w-5 h-5" />
            </Button>
          </div>

          <Separator className="mb-8" />

          <nav className="space-y-6">
            {sidebarItems.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-3.5 cursor-pointer"
              >
                <item.icon className="w-6 h-6 text-[#787486]" />
                <span className="[font-family:'Inter',Helvetica] font-medium text-[#787486] text-base">
                  {item.label}
                </span>
              </div>
            ))}
          </nav>

          <Separator className="my-8" />

          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="[font-family:'Inter',Helvetica] font-bold text-[#787486] text-xs">
                MY PROJECTS
              </h3>
              <PlusIcon className="w-4 h-4 text-[#787486]" />
            </div>

            <div className="space-y-4">
              {projects.map((project, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-3 p-2 rounded-md ${project.active ? "bg-[#5030e514]" : ""}`}
                >
                  <div className={`w-2 h-2 rounded ${project.color}`} />
                  <span
                    className={`[font-family:'Inter',Helvetica] font-medium text-base ${project.active ? "text-[#0d062d]" : "text-[#787486]"}`}
                  >
                    {project.name}
                  </span>
                  {project.active && (
                    <MoreHorizontalIcon className="w-4 h-4 text-[#0d062d] ml-auto" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Thoughts Time Section */}
        <div className="absolute bottom-8 left-6 right-6 z-10">
          <img
            className="absolute top-[-50px] left-[70px] w-[206px] h-[233px] z-0"
            alt="Union"
            src="/union.svg"
          />
          <div className="bg-[#fcd64ab2] w-[33px] h-[33px] rounded-[16.5px] blur-[17px] mx-auto mb-4 relative z-10" />
          <div className="text-center relative z-10 bg-white/90 backdrop-blur-sm rounded-lg p-4">
            <LightbulbIcon className="w-6 h-6 mx-auto mb-4" />
            <h4 className="[font-family:'Inter',Helvetica] font-medium text-black text-sm mb-4">
              Thoughts Time
            </h4>
            <p className="[font-family:'Inter',Helvetica] font-normal text-[#787486] text-xs text-center mb-4">
              We don't have any notice for you, till then you can share your
              thoughts with your peers.
            </p>
            <Input
              placeholder="Write a message"
              className="bg-white rounded text-sm [font-family:'Inter',Helvetica] font-medium"
            />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Input
              placeholder="SearchIcon for anything..."
              className="w-[417px] h-11 bg-neutral-100 border-0 pl-12"
            />
            <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-[22px] h-[22px] text-[#787486]" />
          </div>

          <div className="flex items-center gap-6">
            <CalendarIcon className="w-6 h-6 text-[#787486]" />
            <MessageCircleIcon className="w-6 h-6 text-[#787486]" />
            <img
              className="w-6 h-6"
              alt="Notification"
              src="/vuesax-linear-notification.svg"
            />

            <div className="flex items-center gap-4">
              <div className="text-right">
                <div className="[font-family:'Inter',Helvetica] font-normal text-[#0d062d] text-base">
                  Palak Jain
                </div>
                <div className="[font-family:'Inter',Helvetica] font-normal text-[#787486] text-sm">
                  Rajathan, India
                </div>
              </div>
              <ChevronDownIcon className="w-[18px] h-[18px] text-[#787486]" />
            </div>
          </div>
        </header>

        {/* Project Title and Actions */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <h1 className="[font-family:'Inter',Helvetica] font-semibold text-[#0d062d] text-[46px]">
              Mobile App
            </h1>
            <img
              className="w-[30px] h-[30px]"
              alt="Edit"
              src="/vuesax-linear-arrow-square-up-1.svg"
            />
            <div className="w-[30px] h-[30px] flex items-center justify-center bg-[url(/vuesax-linear-arrow-square-up.svg)] bg-[100%_100%]">
              <img
                className="w-4 h-4"
                alt="Link"
                src="/vuesax-outline-link.svg"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="outline" className="h-auto gap-2">
              <PlusIcon className="w-[18px] h-[18px]" />
              Invite
            </Button>

            <div className="flex -space-x-2">
              {teamMembers.map((member, index) => (
                <Avatar
                  key={index}
                  className="w-[38px] h-[38px] border-2 border-white"
                >
                  <AvatarImage src={member.src} alt={member.alt} />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
              ))}
              <div className="w-[38px] h-[38px] bg-[#f3d7da] rounded-full border-2 border-white flex items-center justify-center">
                <span className="[font-family:'Inter',Helvetica] font-medium text-[#d15b67] text-[15px]">
                  +2
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <FilterBar />

        {/* Action Buttons */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="outline" className="h-10 gap-2">
            <UsersIcon className="w-4 h-4" />
            ShareIcon
          </Button>
          <Separator orientation="vertical" className="h-7" />
          <Button className="w-10 h-10 bg-[#5030e5] p-0">
            <PlayIcon className="w-5 h-5 text-white" />
          </Button>
          <MenuIcon className="w-[21px] h-[21px] text-[#787486]" />
        </div>

        {/* Kanban Board */}
        <DragDropContext onDragEnd={handleDragEnd}>
          <div className="grid grid-cols-3 gap-6">
            <KanbanColumn
              title="To Do"
              status="todo"
              tasks={tasksByStatus.todo}
              color="#5030e5"
            />
            <KanbanColumn
              title="On Progress"
              status="inprogress"
              tasks={tasksByStatus.inprogress}
              color="#ffa500"
            />
            <KanbanColumn
              title="Done"
              status="done"
              tasks={tasksByStatus.done}
              color="#76a4ea"
            />
          </div>
        </DragDropContext>

      </main>
    </div>
  );
};
