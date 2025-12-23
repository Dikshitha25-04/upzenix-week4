// import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";

// const data = {
//   booked: ["Avatar", "Inception"],
//   pending: ["Interstellar"],
//   cancelled: ["Joker"],
// };

// export default function Kanban() {
//   return (
//     <>
//       <h2 className="text-2xl font-bold mb-6">Ticket Status</h2>

//       <DragDropContext onDragEnd={() => {}}>
//         <div className="flex gap-6">
//           {Object.entries(data).map(([col, items]) => (
//             <Droppable droppableId={col} key={col}>
//               {(provided) => (
//                 <div
//                   ref={provided.innerRef}
//                   {...provided.droppableProps}
//                   className="bg-gray-200 dark:bg-gray-700 p-4 w-64 rounded"
//                 >
//                   <h3 className="font-bold mb-4 capitalize">{col}</h3>

//                   {items.map((item, index) => (
//                     <Draggable draggableId={item} index={index} key={item}>
//                       {(prov) => (
//                         <div
//                           ref={prov.innerRef}
//                           {...prov.draggableProps}
//                           {...prov.dragHandleProps}
//                           className="bg-white dark:bg-gray-800 p-3 mb-3 rounded shadow"
//                         >
//                           🎬 {item}
//                         </div>
//                       )}
//                     </Draggable>
//                   ))}
//                   {provided.placeholder}
//                 </div>
//               )}
//             </Droppable>
//           ))}
//         </div>
//       </DragDropContext>
//     </>
//   );
// }






import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { Film } from "lucide-react";
import { useState } from "react";

const initialData = {
  todo: ["Upcoming Movies", "Poster Design"],
  progress: ["Marketing Campaign"],
  done: ["Trailer Release"],
};

export default function Kanban() {
  const [data, setData] = useState(initialData);

  const onDragEnd = (result) => {
    if (!result.destination) return;

    const sourceCol = result.source.droppableId;
    const destCol = result.destination.droppableId;

    const sourceItems = Array.from(data[sourceCol]);
    const [moved] = sourceItems.splice(result.source.index, 1);

    const destItems = Array.from(data[destCol]);
    destItems.splice(result.destination.index, 0, moved);

    setData({
      ...data,
      [sourceCol]: sourceItems,
      [destCol]: destItems,
    });
  };

  return (
    <>
      <h2 className="text-2xl font-bold mb-6">🎟 Movie Task Board</h2>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex gap-6">
          {Object.entries(data).map(([col, items]) => (
            <Droppable droppableId={col} key={col}>
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className="bg-gray-200 dark:bg-gray-700 p-4 w-64 rounded"
                >
                  <h3 className="font-bold mb-4 uppercase">{col}</h3>

                  {items.map((item, index) => (
                    <Draggable key={item} draggableId={item} index={index}>
                      {(prov) => (
                        <div
                          ref={prov.innerRef}
                          {...prov.draggableProps}
                          {...prov.dragHandleProps}
                          className="bg-yellow-100 dark:bg-yellow-300 p-3 mb-3 rounded shadow flex items-center gap-2 cursor-pointer"
                        >
                          <Film size={16} />
                          <span className="font-medium">{item}</span>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </DragDropContext>
    </>
  );
}



