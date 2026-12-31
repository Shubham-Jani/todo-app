using TodoApi.Models;

namespace TodoApi.Data;

public static class DbInitializer
{
    public static void Seed(TodoDbContext context)
    {
        context.Database.EnsureCreated();

        if (context.Todos.Any())
        {
            return;
        }

        var initialTodos = new List<Todo>
        {
            new() { Title = "TODO1", Completed = true },
            new() { Title = "TODO2", Completed = false },
            new() { Title = "Do this", Completed = true },
            new() { Title = "Do that", Completed = false },
            new() { Title = "Buy groceries", Completed = false },
            new() { Title = "Call mom", Completed = true },
            new() { Title = "Check email", Completed = true },
            new() { Title = "Pay electricity bill", Completed = false },
            new() { Title = "Clean desk", Completed = false },
            new() { Title = "Read book", Completed = false },
            new() { Title = "Go for a walk", Completed = true },
            new() { Title = "Drink water", Completed = true },
            new() { Title = "Fix bike tire", Completed = false },
            new() { Title = "Watch that video", Completed = false },
            new() { Title = "Backup laptop", Completed = false },
            new() { Title = "Order new charger", Completed = true },
            new() { Title = "Book train ticket", Completed = false },
            new() { Title = "Reply to message", Completed = false },
            new() { Title = "Update resume", Completed = true },
            new() { Title = "Test search bar", Completed = false },
            new() { Title = "Do laundry", Completed = false },
            new() { Title = "Cook dinner", Completed = false },
            new() { Title = "Charge headphones", Completed = true },
            new() { Title = "Something later", Completed = false },
            new() { Title = "Final todo", Completed = false }
        };

        context.Todos.AddRange(initialTodos);
        context.SaveChanges();
    }
}
