import json

# The Moonlight II theme overrides (minified slightly for cleaner JSON injection)
MOONLIGHT_OVERRIDES = """
    /* MOONLIGHT II THEME OVERRIDES */
    @base:      #222436;
    @mantle:    #1e2030;
    @crust:     #191a2a;

    @text:      #c8d3f5;
    @subtext1:  #b4c2f0;
    @subtext0:  #828bb8;
    @overlay2:  #7a88cf;
    @overlay1:  #444a73;
    @overlay0:  #2f334d;
    @surface2:  #2f334d;
    @surface1:  #1e2030;
    @surface0:  #191a2a;

    @red:       #ff5370;
    @pink:      #ff757f;
    @mauve:     #a9b8e8;
    @lavender:  #a9b8e8;
    @blue:      #7cafff;
    @sapphire:  #3b63cf;
    @sky:       #60bdff;
    @teal:      #78dbff;
    @green:     #7af8ca;
    @yellow:    #ffc777;
    @peach:     #f8b576;
    @maroon:    #c53b53;
    @flamingo:  #fd8aca;
    @rosewater: #ff757f;

    @accent:    @blue;
"""

def modify_styles():
    input_file = 'import.json'
    output_file = 'moonlight_import.json'

    try:
        with open(input_file, 'r', encoding='utf-8') as f:
            data = json.load(f)

        count = 0
        for style in data:
            # Check if it has sourceCode (some settings objects might not)
            if 'sourceCode' in style:
                # We look for the standard Catppuccin library call
                target_string = "#lib.palette();"
                
                # If the style uses the library, we inject our overrides immediately after
                if target_string in style['sourceCode']:
                    # Replace the palette call with the palette call + our overrides
                    style['sourceCode'] = style['sourceCode'].replace(
                        target_string, 
                        target_string + "\n" + MOONLIGHT_OVERRIDES
                    )
                    
                    # Update metadata to distinguish the theme
                    if 'name' in style:
                        style['name'] = style['name'].replace("Catppuccin", "Moonlight")
                    
                    count += 1

        with open(output_file, 'w', encoding='utf-8') as f:
            json.dump(data, f, indent=4)

        print(f"Success! Converted {count} themes.")
        print(f"Created '{output_file}'. Import this file into Stylus.")

    except FileNotFoundError:
        print(f"Error: Could not find '{input_file}' in this directory.")
    except Exception as e:
        print(f"An error occurred: {e}")

if __name__ == "__main__":
    modify_styles()